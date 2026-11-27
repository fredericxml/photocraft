<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder {
  public function run() {
    if (!DB::table('admin')->exists()) {
      DB::table('admin')->insert([
        'id' => 1,
        'first_name' => 'Photo',
        'last_name' => 'Craft',
        'photo' => '60bc9fb51df85.jpg',
        'bio' => 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illo aperiam dolores suscipit ea nisi exercitationem impedit vero unde corrupti. In sed fugit expedita voluptatem quidem aliquid distinctio voluptatibus tempore dolores.',
        'skills' => json_encode([
          ['id' => 1, 'name' => 'Photography', 'percentage' => '80'],
          ['id' => 2, 'name' => 'Photomotion', 'percentage' => '85'],
          ['id' => 3, 'name' => 'Photoshop', 'percentage' => '75'],
        ]),
        'greetings' => "Need to say hi, wanna contact admin, idea, feedback or want to advertise here? Okay, it's simple! Just fill the fields and feel free to leave your message.",
        'email' => 'photographer@example.com',
        'location' => 'Example City',
      ]);
    }

    if (!DB::table('settings')->exists()) {
      DB::table('settings')->insert([
        'id' => 1,
        'registration_password' => '',
        'email_notification' => false,
      ]);
    }

    if (!DB::table('photos')->exists()) {
      DB::table('photos')->insert([
        ['id' => 1, 'section' => 'carousel', 'filename' => '60cd9d4c9686f.jpg', 'caption' => null],
        ['id' => 2, 'section' => 'carousel', 'filename' => '60cd9d401bcb4.jpg', 'caption' => null],
        ['id' => 3, 'section' => 'carousel', 'filename' => '60cd9d2b142d1.jpg', 'caption' => null],
        ['id' => 4, 'section' => 'carousel', 'filename' => '60cd9d1992e29.jpg', 'caption' => null],
        ['id' => 5, 'section' => 'carousel', 'filename' => '60cd9d0592d99.jpg', 'caption' => null],
        ['id' => 6, 'section' => 'carousel', 'filename' => '60cd8f7ab8605.jpg', 'caption' => null],
        ['id' => 7, 'section' => 'carousel', 'filename' => '60cd8f66c3927.jpg', 'caption' => null],
        ['id' => 8, 'section' => 'carousel', 'filename' => '60cd8f45743fd.jpg', 'caption' => null],
        ['id' => 9, 'section' => 'portfolio', 'filename' => '60cd9f1807c5c.jpg', 'caption' => null],
        ['id' => 10, 'section' => 'portfolio', 'filename' => '60cd9f2526792.jpg', 'caption' => null],
        ['id' => 11, 'section' => 'portfolio', 'filename' => '60cd9f32d6ef3.jpg', 'caption' => null],
        ['id' => 12, 'section' => 'portfolio', 'filename' => '60cd9f3fee8e0.jpg', 'caption' => null],
        ['id' => 13, 'section' => 'portfolio', 'filename' => '60cf43c4f1934.jpg', 'caption' => null],
        ['id' => 14, 'section' => 'portfolio', 'filename' => '60cf43e3632d7.jpg', 'caption' => null],
        ['id' => 15, 'section' => 'portfolio', 'filename' => '60cf444ec1dac.jpg', 'caption' => null],
        ['id' => 16, 'section' => 'portfolio', 'filename' => '60cf446e37e2b.jpg', 'caption' => null],
        ['id' => 17, 'section' => 'portfolio', 'filename' => '60cf448762b7b.jpg', 'caption' => null],
        ['id' => 18, 'section' => 'portfolio', 'filename' => '60cf44b3f0b29.jpg', 'caption' => null],
        ['id' => 19, 'section' => 'portfolio', 'filename' => '60cf44c74f1a3.jpg', 'caption' => null],
        ['id' => 20, 'section' => 'portfolio', 'filename' => '60cf44d2a91ad.jpg', 'caption' => null],
        ['id' => 21, 'section' => 'portfolio', 'filename' => '60cf44f623732.jpg', 'caption' => null],
        ['id' => 22, 'section' => 'portfolio', 'filename' => '60cf4511e188f.jpg', 'caption' => null],
        ['id' => 23, 'section' => 'portfolio', 'filename' => '60cf451c0d07b.jpg', 'caption' => null],
      ]);
    }
  }
}
