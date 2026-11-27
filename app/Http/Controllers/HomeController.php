<?php

namespace App\Http\Controllers;

use App\Models\Home;
use App\Models\Core;
use App\Models\Photo;
use App\Models\User;
use App\Notifications\MessageSent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;
use Intervention\Image\Facades\Image;
use Intervention\Image\Exception\NotReadableException;

class HomeController extends Controller {
  public function __construct() {
    $this->Home  = new Home();
    $this->Core  = new Core();
    $this->Photo = new Photo();
  }

  public function index(Request $request) {
    $ip_address = $request->ip();
    $this->Home->Visitor($ip_address);

    return view('home/app', [
      'admin'     => $this->Home->getAdminData(),
      'carousel'  => $this->Photo->getPhotos('carousel'),
      'portfolio' => $this->Photo->getPhotos('portfolio')
    ]);
  }

  public function sendMessage(Request $request) {
    $validated = $request->validate([
      'name'    => 'required|string|max:100',
      'email'   => 'required|email|max:255',
      'message' => 'required|string|max:1000'
    ]);

    $notify = array(
      'status' => false,
      'data'   => []
    );

    $request->session()->forget('pending_message_notification');
    if ($this->Home->sendMessage($validated)) {
      if ($this->Core->getSetting()->email_notification == 1) {
        $request->session()->put('pending_message_notification', $validated);
        $notify = array(
          'status' => true,
          'data'   => $validated
        );
      }
      $message = 'Thank you! Your message has been sent.';
    } else {
      $message = 'It seems that my mail server is not responding. Please try again later.';
    }
    
    return response()->json([
      'message' => $message,
      'notify'  => $notify
    ]);
  }

  public function notifyAdmin(Request $request) {
    $validated = $request->session()->pull('pending_message_notification');
    abort_unless($validated && $this->Core->getSetting()->email_notification == 1, 403);

    $users = User::all();
    $admin = $this->Home->getAdminData();
    $name  = $admin->first_name . ' ' . $admin->last_name;

    foreach ($users as $user) {
      Notification::send($user, new MessageSent($name, $validated));
    }

    return response()->json(['status' => true]);
  }

  public function optimizeImg($size, $filename) {
    $presets = [
      'w-800'        => ['path' => '',       'width' => 800],
      'w-photo-1200' => ['path' => 'photo/', 'width' => 1200],
      'w-photo-800'  => ['path' => 'photo/', 'width' => 800],
      'w-photo-400'  => ['path' => 'photo/', 'width' => 400]
    ];

    abort_unless(isset($presets[$size]), 404);
    abort_unless(preg_match('/\A[A-Za-z0-9_-]+\.(?:jpe?g|png|gif|bmp|webp)\z/i', $filename), 404);

    $config = $presets[$size];
    $directory = realpath(public_path('img/' . $config['path']));
    abort_unless($directory !== false, 404);

    $source = realpath($directory . DIRECTORY_SEPARATOR . $filename);
    abort_unless($source !== false && dirname($source) === $directory && is_file($source), 404);

    try {
      $img = Image::cache(function ($image) use ($source, $config) {
        $image->make($source)
          ->resize($config['width'], null, function ($constraint) {
            $constraint->aspectRatio();
          })
          ->encode('jpg', 80);
      }, 1440, true);
    } catch (NotReadableException $exception) {
      abort(404);
    }

    return $img->response('jpg', 80);
  }
}
