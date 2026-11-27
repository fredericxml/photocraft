<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreatePhotocraftTables extends Migration {
  public function up() {
    Schema::create('admin', function (Blueprint $table) {
      $table->bigIncrements('id');
      $table->string('first_name');
      $table->string('last_name')->nullable()->default('');
      $table->string('photo');
      $table->string('bio', 1000)->nullable()->default('');
      $table->longText('skills');
      $table->string('greetings', 1000)->nullable()->default('');
      foreach (['email', 'location', 'facebook', 'twitter', 'telegram', 'instagram', 'whatsapp'] as $column) {
        $table->string($column)->nullable()->default('');
      }
      $table->string('phone', 25)->nullable()->default('');
    });

    Schema::create('photos', function (Blueprint $table) {
      $table->bigIncrements('id');
      $table->string('section', 25);
      $table->string('filename');
      $table->string('caption', 500)->nullable()->default('');
    });

    Schema::create('settings', function (Blueprint $table) {
      $table->bigIncrements('id');
      $table->string('registration_password')->default('');
      $table->boolean('email_notification')->default(false);
    });
  }

  public function down() {
    Schema::dropIfExists('settings');
    Schema::dropIfExists('photos');
    Schema::dropIfExists('admin');
  }
}
