<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    public function test_seeded_homepage_is_accessible()
    {
        $this->seed();

        $this->get('/')
            ->assertOk()
            ->assertSee('PhotoCraft')
            ->assertSee('data-src="' . url('optimize/w-photo-1200/60cd8f45743fd.jpg') . '"', false)
            ->assertSee('href="' . url('optimize/w-photo-800/60cd9f1807c5c.jpg') . '"', false)
            ->assertSee('data-bg="' . url('optimize/w-photo-400/60cd9f1807c5c.jpg') . '"', false)
            ->assertSee('src="' . url('optimize/w-800/60bc9fb51df85.jpg') . '"', false);
        $this->assertDatabaseCount('visitors', 1);
    }
    public function test_admin_photo_list_uses_optimized_images()
    {
        $this->seed();
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get('/admin/photo/portfolio')
            ->assertOk()
            ->assertSee('src="' . url('optimize/w-photo-400/60cd9f1807c5c.jpg') . '"', false)
            ->assertSee('src="' . url('optimize/w-photo-800/60cd9f1807c5c.jpg') . '"', false);
    }
}
