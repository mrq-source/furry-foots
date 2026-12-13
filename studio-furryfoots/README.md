# Furry Foots Sanity Studio

Standalone Sanity Studio for project `6c3osizq`, using the `production` dataset.

## Run locally

From this directory:

```bash
npm run dev
```

The Studio uses the `galleryImage` and `testimonial` document types. The static
website at the repository root reads published documents from the public
production dataset; it does not use a browser token. The CORS origins configured
for the website are `https://furryfoots.in` and `http://localhost:5500`.

The website's Services section remains static and is not managed by Sanity.
