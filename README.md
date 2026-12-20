# Furry Foots Website

This is a static website for Furry Foots Pet Grooming Studio. It uses:

- `index.html` for the page structure and content
- `style.css` for layout and image styling
- `script.js` for testimonials, the gallery lightbox, navigation, and other interactions
- `PETSHOP/` for all website images

No build step or package installation is required.

## Opening the Website

Open `index.html` directly in a browser, or use a local server for the most reliable testing:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000` in a browser.

## Project Files

| File or folder | Purpose |
|---|---|
| `index.html` | Page sections, links, services, contact details, and gallery cards |
| `style.css` | Fonts, colors, responsive layout, animations, and gallery photo mappings |
| `script.js` | Mobile menu, testimonials, gallery lightbox, and footer year |
| `PETSHOP/` | Logos, service images, and pet gallery photos |

Keep the `PETSHOP` folder in the project root so that paths such as `PETSHOP/img-1.jpeg` continue to work.

## Adding Pictures to the Pet Gallery

The gallery is in the **Our Pet's Room** section.

### 1. Add the image file

Copy the new image into the `PETSHOP/` folder.

Use a simple filename whenever possible, for example:

```text
PETSHOP/gallery-42.jpeg
```

Avoid special characters and spaces in filenames for easier maintenance.

### 2. Add a gallery card

In `index.html`, find the `<div class="p-img-container" id="petImgContainer">` section. Add one card for each image:

```html
<div class="p-card p-img-42"></div>
```

Use the next unique number. Do not reuse an existing `p-img-N` number.

### 3. Connect the card to the image

In `style.css`, find the **INDIVIDUAL PHOTOS** section near the bottom. Add a matching CSS rule:

```css
.p-img-42{
    background-image: url("PETSHOP/gallery-42.jpeg");
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
}
```

The number must match across all three places:

1. The CSS class in `index.html`, such as `p-img-42`
2. The CSS selector in `style.css`, such as `.p-img-42`
3. The image path in the CSS rule

Example for adding a complete photo:

```html
<!-- index.html -->
<div class="p-card p-img-42"></div>
```

```css
/* style.css */
.p-img-42{
    background-image: url("PETSHOP/gallery-42.jpeg");
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
}
```

### 4. Adjust the image crop

The square gallery tile uses `background-size: cover`, so only part of a portrait or landscape image may be visible.

Use `background-position` to choose the visible area:

```css
background-position: center;        /* center of the image */
background-position: top;           /* keep the top visible */
background-position: bottom;        /* keep the bottom visible */
background-position: center -40px;  /* move the image upward */
background-position: center 40px;   /* move the image downward */
```

If a filename already contains a space, it must be escaped in CSS or renamed. Renaming the file to a simple name is strongly recommended:

```css
/* Harder to maintain */
background-image: url(PETSHOP/NEW\ IMG-1.jpeg);

/* Easier to maintain */
background-image: url("PETSHOP/gallery-42.jpeg");
```

After adding the card and CSS rule, refresh the website and click the photo to verify that the lightbox opens it.

## Adding or Changing Testimonials

Testimonials are stored in `script.js` in the `testimonials` array near the top of the file.

Add a new object after the final existing testimonial, separated by a comma:

```javascript
    {
        name: "Customer Name",
        review: "Their testimonial text goes here."
    },
```

The full format is:

```javascript
const testimonials = [
    {
        name: "Namya Gala",
        review: "Loved the service! I will visit again."
    },
    {
        name: "Customer Name",
        review: "Add the complete customer review here."
    }
];
```

Rules:

- Use double quotes around names and reviews.
- Separate each testimonial object with a comma.
- Put the final testimonial without a trailing comma, or keep a trailing comma consistently.
- If a review has a quotation mark, escape it with a backslash, for example:

```javascript
review: "The groomer said \"your pet looks great!\""
```

The website displays a shortened review card and adds a `...` button when the text is long. Clicking `...` opens the complete testimonial.

The `img` field is optional and is not currently used to display customer photos:

```javascript
{
    name: "Customer Name",
    img: "PETSHOP/img-4.jpeg",
    review: "Their testimonial text goes here."
}
```

Do not remove the comma after the final item if another testimonial follows it.

## Changing Other Images

These commonly edited images are referenced directly in `index.html`:

- Logo: `PETSHOP/edited-photo (2).png`
- Text logo: `PETSHOP/edited-photo (9).png`
- Main hero logo: `PETSHOP/logo.jpeg`
- About image: `PETSHOP/img-1.jpeg`
- Service images: `PETSHOP/cover-1.png` through `PETSHOP/cover-8.png`
- Footer logo: `PETSHOP/edited-photo (9).png`

To replace one image, keep the existing filename and replace the file itself, or change the `src` path in `index.html`. The second option is recommended if you want both the old and new file to remain available.

## Before Handover

1. Open `index.html` locally.
2. Check the gallery on desktop and a mobile-sized browser.
3. Confirm every gallery photo appears and opens in the lightbox.
4. Confirm every testimonial has a name and review.
5. Check the navigation, WhatsApp link, phone link, email link, and map link.
6. Verify that no image filename contains a broken or misspelled path.
7. Keep a backup copy of `index.html`, `style.css`, `script.js`, and `PETSHOP/`.
