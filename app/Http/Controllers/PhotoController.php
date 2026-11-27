<?php

namespace App\Http\Controllers;

use App\Models\Photo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;

class PhotoController extends Controller {
  public function __construct() {
    $this->Photo = new Photo();
  }

  public function show($section) {
    abort_unless(in_array($section, ['carousel', 'portfolio'], true), 404);
    return view('admin/photo-list', [
      'section' => $section,
      'photos'  => $this->Photo->getPhotos($section)
    ]);
  }

  public function store(Request $request) {
    $request->validate([
      'section' => 'required|in:carousel,portfolio',
      'photo'   => 'required|image|mimes:jpeg,jpg,png,gif,bmp,webp',
      'caption' => 'nullable|string|max:500'
    ]);

    $file = $request->photo;
    $file_name = uniqid() . '.' . $file->extension();
    $file->move(public_path('img/photo'), $file_name);

    $data = array(
      'section'  => $request->section,
      'filename' => $file_name,
      'caption'  => $request->caption
    );
    
    $message = $this->Photo->addNewPhoto($data) ? 'Your photo has been uploaded!' : 'Nothing was uploaded!';
    Session::flash('message', $message);

    return true;
  }
  
  public function update(Request $request) {
    $request->validate([
      'id'      => 'required|integer',
      'photo'   => 'nullable|image|mimes:jpeg,jpg,png,gif,bmp,webp',
      'caption' => 'nullable|string|max:500'
    ]);

    $id = $request->id;
    $photo = $this->Photo->findPhoto($id);
    abort_unless($photo, 404);

    $data = ['caption' => $request->caption];

    if ($request->hasFile('photo')) {
      $file = $request->photo;
      $filename = uniqid() . '.' . $file->extension();
      $file->move(public_path('img/photo'), $filename);

      $data['filename'] = $filename;
    }

    $updated = $this->Photo->updatePhoto($id, $data);
    if (isset($data['filename'])) {
      $this->removePhotoFile($updated ? $photo->filename : $data['filename']);
    }
    $message = $updated ? 'Your photo has been updated!' : 'Nothing was updated!';
    Session::flash('message', $message);

    return true;
  }

  public function destroy(Request $request) {
    $request->validate(['id' => 'required|integer']);
    $id = $request->id;
    $photo = $this->Photo->findPhoto($id);
    abort_unless($photo, 404);

    if ($this->Photo->deletePhoto($id)) {
      $this->removePhotoFile($photo->filename);
      $message = 'Your photo has been deleted!';
    } else {
      $message = 'Nothing was deleted!';
    }
    Session::flash('message', $message);

    return true;
  }

  private function removePhotoFile($filename) {
    if (!is_string($filename) || $filename !== basename($filename)) {
      return;
    }
    $path = public_path('img/photo/' . $filename);
    if (is_file($path)) {
      unlink($path);
    }
  }
}
