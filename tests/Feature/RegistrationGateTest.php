<?php

namespace Tests\Feature;

use Tests\TestCase;

class RegistrationGateTest extends TestCase {
  public function test_registration_is_disabled_without_a_configured_password() {
    config(['photocraft.registration_password' => null]);

    $this->from('/register')->post('/register/verify', ['password' => 'example-password'])
      ->assertRedirect('/register')
      ->assertSessionMissing('verified_registration');
  }

  public function test_correct_registration_password_unlocks_registration_form() {
    config(['photocraft.registration_password' => 'example-password']);

    $this->post('/register/verify', ['password' => 'example-password'])
      ->assertRedirect('/register/verified')
      ->assertSessionHas('verified_registration', true);
  }

  public function test_direct_notification_without_a_submitted_message_is_forbidden() {
    $this->postJson('/notify-admin', [])->assertForbidden();
  }
}
