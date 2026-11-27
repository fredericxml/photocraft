# PhotoCraft

PhotoCraft is a full-stack photography content management system built with Laravel and MySQL. It combines a public photography portfolio with an administrative dashboard for managing galleries, profile information, contact messages, and visitor statistics. Images are resized and compressed on demand, with caching for repeated requests.

Originally developed in 2021.

## Features

### Public website

- Responsive photography portfolio with an image carousel, gallery, and lightbox.
- Lazy-loaded gallery images.
- On-demand image resizing, JPEG compression, and caching for gallery, carousel, and profile images.
- Photographer profile, biography, skills, and contact information.
- Contact form with optional email notifications to administrators.

### Administration

- Dashboard with daily, unique, and total visitor counts and unread message statistics.
- Upload, edit, and delete carousel and portfolio photos, with optimized thumbnails and previews.
- Manage profile details, skills, contact information, and social links.
- Read and delete incoming messages and toggle email notifications.
- Registration protected by a configurable access password, email verification, login, password recovery, and account settings.

## Technology stack

- PHP and Laravel 8
- MySQL / MariaDB
- Blade, Bootstrap 5, jQuery, and JavaScript
- Intervention Image 2 and Intervention ImageCache 2 (GD)
- Laravel Mail and Notifications
- Composer and PHPUnit

## Getting started

### Requirements

- PHP 7.3 or 8.0 (the original application's runtime generation), with the extensions required by Laravel and Composer, including PDO MySQL, Mbstring, OpenSSL, Fileinfo, DOM, XML, and Tokenizer, as well as GD with JPEG support for image optimization.
- Composer 2
- MySQL or MariaDB
- Internet access for frontend libraries loaded from CDNs.

This is a historical application with legacy dependencies. Use an isolated local development environment rather than exposing it to the public internet.

### Installation

Clone the repository and open its root directory. Install the locked PHP dependencies:

```bash
composer install
```

Copy the example environment file to `.env` (`cp .env.example .env` on macOS/Linux, or `Copy-Item .env.example .env` in PowerShell), then generate an application key:

```bash
php artisan key:generate
```

Create an empty MySQL database named `photocraft` and configure its connection in `.env`:

```dotenv
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=photocraft
DB_USERNAME=root
DB_PASSWORD=
```

Use the database credentials for your local environment. Set `PHOTOCRAFT_REGISTRATION_PASSWORD` to a private access password of your choice to enable administrator registration.

Initialize the database with the bundled sample profile and gallery:

```bash
php artisan migrate --seed
```

Alternatively, import `photocraft.sql` into an empty database instead of running the migration and seeding command. Do not use both initialization methods on the same database.

Start the development server:

```bash
php artisan serve
```

Open `http://127.0.0.1:8000`. The public website uses bundled CSS and JavaScript and CDN-hosted libraries; a Node.js build is not required for the standard application.

### Administrator access

1. Open `/register` and enter the configured registration access password.
2. Create an account with a username, email address, and password.
3. Verify the email address using the verification link.
4. Open `/admin` to manage the website. Use `/login` for subsequent sign-ins.

No administrator account is seeded. All verified accounts have administrator access, so keep the registration access password private. Leave it empty when no additional accounts should be registered.

### Email configuration

The default `MAIL_MAILER=log` writes outgoing email to Laravel's log instead of sending it. For local development, retrieve the verification link from `storage/logs/laravel.log` and open it in the same browser session. Use the URL shown by the development server consistently and set `APP_URL` accordingly.

To deliver actual verification, password reset, and contact notification emails, configure an SMTP mailer in `.env`:

```dotenv
MAIL_MAILER=smtp
MAIL_HOST=
MAIL_PORT=587
MAIL_USERNAME=
MAIL_PASSWORD=
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=
MAIL_FROM_NAME="PhotoCraft"
```

Use your mail provider's settings and never commit `.env`. Contact notification emails can be enabled from the message management page.

### File storage

Gallery uploads are stored in `public/img/photo/`, and the profile image is stored in `public/img/`. The PHP process needs write access to these directories, `storage/`, and `bootstrap/cache/`. Back up uploaded images together with the database when retaining local data.

## Image optimization

PhotoCraft serves resized images through `/optimize/{size}/{filename}`. The endpoint uses predefined widths, preserves the original aspect ratio, and returns JPEG images at quality 80. Processed images are cached for 24 hours using Laravel's configured cache store (the file cache by default).

| Preset | Width | Use |
| --- | ---: | --- |
| `w-800` | 800 px | Profile image |
| `w-photo-1200` | 1200 px | Homepage carousel |
| `w-photo-800` | 800 px | Gallery lightbox and admin preview |
| `w-photo-400` | 400 px | Gallery and admin thumbnails |

The original files remain in their upload directories. Invalid presets or missing image files return HTTP 404. GD with JPEG support is required; support for other uploaded raster formats depends on the installed GD build.

## Project structure

```text
app/                  Controllers, models, middleware, notifications
config/               Application and framework configuration
database/             Migrations, factories, and seeders
public/               Public entry point, images, CSS, and JavaScript
resources/views/      Public, authentication, and administrator views
routes/               Application routes
tests/                PHPUnit feature and unit tests
photocraft.sql        Alternative database initialization script
```

## Testing

After installing dependencies and generating an application key, enable the PDO SQLite extension (`pdo_sqlite`) and run:

```bash
php artisan test
```

The test configuration uses an in-memory SQLite database rather than the local MySQL database. Feature tests cover the seeded homepage, registration access control, rejection of unsolicited notification requests, optimized image URLs on public and admin pages, invalid image requests, and JPEG output dimensions. The image tests require GD with JPEG support.

## License

The original PhotoCraft source code is licensed under the [MIT License](LICENSE).
Photography assets and third-party materials are not covered by this grant; their
respective rights, licenses, and notices continue to apply.
