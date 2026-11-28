# PhotoCraft — Interactive Demo

A browser-only demonstration of PhotoCraft's full-stack photography CMS, using the original public, authentication, and administration layouts. [Full Laravel application](https://github.com/fredericxml/photocraft/tree/master).

## Try the demo

Open the public website and select **Admin** in the footer, or open [`admin/`](admin/). Use the following initial demo credentials:

- Username: `admin`
- Password: `smile`

The original admin sidebar provides Dashboard, Message, Carousel, Portfolio, About me, My contact, Change username, and Change password pages. The public page and administration pages use the same gallery and profile data. Send a sample message on the public page to view it in the admin inbox.

This is a static demonstration, not a secure authentication system. All data and account changes are simulated in the current browser tab's session storage. Use sample information and passwords only. No messages, verification links, reset emails, or uploaded photos are sent to a server. To restore the original demo data, close the tab and open the demo in a fresh tab, or clear its session storage. Image uploads are subject to browser storage limits. The demo's initial data follows the full application's database seeder; visitor counts describe this tab only. Email verification and password reset use local demonstration links. Registration uses the sample gate password `smile`.

## Run locally

Serve the directory over HTTP, for example:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000/`. No PHP, database, build step, or server-side application is required. The original frontend CDN dependencies require an internet connection.

## Image assets

The gallery uses pre-generated WebP images. Carousel images are available at up to 1200 pixels wide; gallery and administration views use 400-pixel thumbnails and 800-pixel previews. The profile and background have shared optimized images. All variants are generated from the source photographs with their aspect ratios preserved and without upscaling. Browser-local uploads are resized and encoded as WebP (with a JPEG fallback). No image processing service or server-side cache is required for this static deployment.

## License

The original source code is licensed under the [MIT License](LICENSE). Photography assets and third-party libraries remain subject to their respective rights and licenses.
