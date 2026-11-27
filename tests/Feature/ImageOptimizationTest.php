<?php

namespace Tests\Feature;

use Tests\TestCase;

class ImageOptimizationTest extends TestCase
{
    public function test_invalid_image_requests_return_not_found()
    {
        $this->get('/optimize/unknown/60cd8f45743fd.jpg')->assertNotFound();
        $this->get('/optimize/w-photo-400/missing.jpg')->assertNotFound();
        $this->get('/optimize/w-photo-400/.env')->assertNotFound();
        $this->get('/optimize/w-800/60cd8f45743fd.jpg')->assertNotFound();
    }

    public function test_gallery_image_is_resized_to_a_jpeg()
    {
        $response = $this->get('/optimize/w-photo-400/60cd8f45743fd.jpg');
        $response->assertOk()->assertHeader('Content-Type', 'image/jpeg');

        $dimensions = getimagesizefromstring($response->getContent());
        $this->assertNotFalse($dimensions);
        $this->assertSame(400, $dimensions[0]);
        $this->assertSame(IMAGETYPE_JPEG, $dimensions[2]);

        $this->get('/optimize/w-photo-400/60cd8f45743fd.jpg')->assertOk();
    }
}
