# Kaari Handmade

A premium, responsive website for **Kaari Handmade**, a handmade crochet studio
(Instagram: [@thekalaa.kaari](https://www.instagram.com/thekalaa.kaari/)).
Built as a static site with HTML5, CSS3 and vanilla JavaScript by
**OmniIntell**.

The site focuses on discovery and a genuinely working custom-order enquiry
workflow: browse the collection, open a piece, choose preferences and send a
structured enquiry through WhatsApp (or copy/download the summary when no
WhatsApp number is configured yet).

---

## Highlights

- Editorial, mobile-first design with a warm handmade palette and self-hosted
  Fraunces + Manrope fonts (no external font requests at runtime).
- Home, collection with URL-driven filters, product detail, five-step custom
  order builder, about, contact, image credits and a 404 page.
- Multi-step enquiry form with per-step validation, image upload preview,
  live summary, review screen and WhatsApp handoff.
- Accessible: semantic landmarks, labelled fields, focus styles, keyboard
  navigation, reduced-motion support and `aria-live` status messages.
- Zero build step, zero dependencies, deployable on GitHub Pages.

## Project structure

```
kaari-handmade/
├── index.html
├── collection.html
├── product.html
├── custom-order.html
├── about.html
├── contact.html
├── credits.html
├── 404.html
├── .nojekyll                  # tells GitHub Pages to skip Jekyll
├── robots.txt
├── sitemap.xml
├── README.md
├── CREDITS.md
└── assets/
    ├── css/
    │   ├── base.css           # tokens, reset, type, shared components
    │   └── pages.css          # page-level layouts
    ├── fonts/                 # Fraunces + Manrope woff2 files
    ├── img/                   # sample photography (replace with real photos)
    └── js/
        ├── config.js          # business configuration (edit this)
        ├── products.js        # catalogue data (edit this)
        ├── ui.js              # navigation, reveals, shared helpers
        ├── catalog.js         # product rendering helpers
        ├── home.js
        ├── collection.js
        ├── product.js
        ├── order.js
        └── contact.js
```

## Preview locally

Any static server works. From the project folder:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

## Configure the business details

Open `assets/js/config.js`:

```js
window.KAARI_CONFIG = {
  brand: {
    name: "Kaari Handmade",
    instagramHandle: "@thekalaa.kaari",
    instagramUrl: "https://www.instagram.com/thekalaa.kaari/",
  },
  whatsapp: {
    number: "", // REQUIRED before launch, digits only, e.g. "919876543210"
    defaultMessage: "Hi Kaari Handmade! I'd like to enquire about a handmade piece.",
  },
  email: "",    // optional, hidden while empty
  location: "", // optional, hidden while empty
  currency: "₹",
  enquiryEndpoint: null, // optional future backend
};
```

**The WhatsApp number is intentionally empty.** Nothing is invented. Until it is
set:

- The custom order builder still works and offers **Copy summary** /
  **Download summary** instead of the WhatsApp button.
- The contact page shows “Coming soon” for WhatsApp.

Once the number is added, the WhatsApp handoff (including the fully formatted
enquiry message) activates everywhere automatically.

### Optional backend

When `enquiryEndpoint` is set, the builder also POSTs the enquiry as JSON
(`{ summary, submittedAt, source }`) to that URL. The WhatsApp handoff stays the
primary path and never fails because the backend is down. No secrets belong in
this frontend file.

## Editing the catalogue

Everything lives in `assets/js/products.js`:

- `KAARI_CATEGORIES` — filter labels and category imagery.
- `KAARI_PRODUCTS` — each entry supports `name`, `category`, `short`,
  `description`, `image`, `alt`, `startingPrice` (number or `null`),
  `colors`, `sizes`, `featured` and `sample`.
- `KAARI_COLORS` — colour names and swatch values used by the chips.

Every sample entry has `sample: true` and displays a “Sample piece” badge and a
preview notice. Replace the samples with confirmed inventory and set
`sample: false` when the owner has approved the content. Leave `startingPrice`
as `null` to show “Price on enquiry”; the site never invents prices.

## Replacing the photography

Sample images are in `assets/img/` and are openly licensed (see `CREDITS.md`).
To use the owner's photographs:

1. Keep the same file names (or update the paths in `products.js` and the HTML).
2. Use portrait images around **4:5** for products and heroes, and square crops
   for the category tiles if desired. The CSS crops with `object-fit: cover`.
3. Recommended: JPEG/WebP, 900–1400 px wide, optimised under ~300 KB each.
4. Update `alt` text in `products.js` (and the hero/category markup in
   `index.html`) to describe the real pieces.
5. Update `CREDITS.md` / `credits.html` if any credited image is removed.

## Deployment on GitHub Pages

The site is ready to publish from the repository root.

```bash
cd kaari-handmade
git init -b main
git add .
git commit -m "Kaari Handmade website"
gh repo create kaari-handmade --public --source=. --remote=origin --push
```

Then enable Pages for the `main` branch, root folder:

```bash
gh api -X POST repos/{owner}/kaari-handmade/pages \
  -f 'source[branch]=main' -f 'source[path]=/'
```

Or in the browser: **GitHub → repository → Settings → Pages → Build and
deployment → Deploy from a branch → main → / (root) → Save**.

The site will be available at:

```
https://<github-user>.github.io/kaari-handmade/
```

`.nojekyll` is already included so GitHub Pages serves all files as-is.

Canonical URLs, `og:url`, `robots.txt` and `sitemap.xml` currently point at the
GitHub Pages URL above. Update them (a find-and-replace on
`https://omkareshwarsinha.github.io/kaari-handmade/`) if the site moves to a
custom domain.

> Note: if the repository is named `<user>.github.io`, the site is served from
> the root URL instead of the subpath. All links in the project are relative, so
> both work.

## Content still required from the business

- [ ] WhatsApp business number (international format).
- [ ] Real product list: names, categories, descriptions and confirmed prices
      (or confirmation that prices are on enquiry).
- [ ] Product photographs (replace the sample imagery).
- [ ] Founder / studio story, location and any contact email if desired.
- [ ] Confirmation of Instagram handle and any other social profiles.
- [ ] Final logo / brand mark if one exists (the flower mark is a placeholder).
- [ ] Any shipping, returns or privacy copy the business needs before launch.

## Technical notes

- No frameworks, no build step, no npm dependencies.
- `window.KAARI_CONFIG` is the single source for business contact details.
- The enquiry form never claims a message was sent: it prepares the message,
  opens WhatsApp (or copies it) and clearly states that the user must press
  send.
- User input is escaped before being inserted into the review HTML, and image
  uploads are limited to image MIME types under 8 MB, previewed locally only.
- Fonts are self-hosted for performance and privacy; all photography is local.

---

Developed by **OmniIntell** for Kaari Handmade.
