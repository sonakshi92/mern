# Apex Deccan Digital — Website (React frontend)

## Run it locally

```bash
npm install
npm run dev
```

Opens at http://localhost:5173. The site works fully on local/fallback
content even before the PHP backend exists — `src/data/api.js` tries the
API first and falls back to `src/data/content.js` if it's unreachable.

## Structure

```
src/
  components/   Header, Footer (shared UI)
  pages/        Home, Services, Pricing, About (process), Contact
  data/
    api.js       fetch wrappers for the PHP backend
    content.js   fallback content (mirrors what the DB will return)
```

## Connecting the PHP backend

When you build the PHP API, it should expose:

- `GET /api/services.php` → JSON array shaped like `services` in `content.js`
- `GET /api/pricing.php` → JSON array shaped like `pricing` in `content.js`
- `POST /api/contact.php` → accepts `{ name, email, phone, service, message }`,
  emails it to apexdeccan@gmail.com (or inserts into a `leads` table), returns `{ ok: true }`

Set `VITE_API_BASE` in a `.env` file to point at the live API once deployed, e.g.:

```
VITE_API_BASE=https://apexdeccandigital.com/api
```

## Deploying to Hostinger

1. Run `npm run build` — outputs static files to `dist/`.
2. Upload the contents of `dist/` to your Hostinger `public_html` (or a subfolder).
3. Put the PHP API files in a folder like `public_html/api/` alongside it,
   or on a subdomain — either way, set `VITE_API_BASE` accordingly before building.
4. Since this is a single-page app with client-side routing, add a
   `.htaccess` rewrite rule in `public_html` so refreshing `/pricing` etc.
   doesn't 404:

```
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```
