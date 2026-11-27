<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    public function test_seeded_homepage_is_accessible()
    {
        $this->seed();

        $this->get('/')->assertOk()->assertSee('PhotoCraft');
        $this->assertDatabaseCount('visitors', 1);
    }
}
