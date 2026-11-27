<?php

namespace App\Http\Controllers;

use App\Models\InterfaceModel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;

class InterfaceController extends Controller {
  public function __construct() {
    $this->Interface = new InterfaceModel();
  }

  public function showAboutMe() {
    return view('admin/about-me', [
      'admin' => $this->Interface->getAdminData()
    ]);
  }

  public function showMyContact() {
    return view('admin/my-contact', [
      'admin' => $this->Interface->getAdminData()
    ]);
  }

  public function updateAboutMe(Request $request) {
    $old_photo = $this->Interface->getAdminData()->photo;

    $request->validate([
      'photo'      => 'nullable|image|mimes:jpeg,jpg,png,gif,bmp,webp',
      'first_name' => 'required|string|max:255',
      'last_name'  => 'nullable|string|max:255',
      'bio'        => 'nullable|string|max:1000',
      'skill'      => 'required|json'
    ]);

    $data = array(
      'first_name' => $request->first_name,
      'last_name'  => $request->last_name,
      'bio'        => $request->bio,
      'skills'     => $request->skill
    );

    if ($request->hasFile('photo')) {
      $file = $request->photo;
      $filename = uniqid() . '.' . $file->extension();
      $file->move(public_path('img/'), $filename);

      $data['photo'] = $filename;
    }

    $updated = $this->Interface->updateAdminData($data);
    if (isset($data['photo'])) {
      $filename = $updated ? $old_photo : $data['photo'];
      if (is_string($filename) && $filename === basename($filename) && is_file(public_path('img/' . $filename))) {
        unlink(public_path('img/' . $filename));
      }
    }
    $message = $updated ? 'Your profile has been updated!' : 'Nothing was updated!';
    Session::flash('message', $message);

    return redirect()->back();
  }

  public function updateMyContact(Request $request) {
    $validated = $request->validate([
      'greetings' => 'nullable|string|max:1000',
      'email'     => 'nullable|email',
      'phone'     => 'nullable|numeric',
      'location'  => 'nullable|string',
      'facebook'  => 'nullable|string',
      'twitter'   => 'nullable|string',
      'telegram'  => 'nullable|string',
      'instagram' => 'nullable|string',
      'whatsapp'  => 'nullable|numeric'
    ]);

    $message = $this->Interface->updateAdminData($validated) ? 'Your contact info has been updated!' : 'Nothing was updated!';
    Session::flash('message', $message);
    
    return redirect()->back();
  }
}
