# CartSnap Affiliate Website

A mobile-friendly static affiliate product showcase for CartSnap.

## Files
- `index.html` — website structure
- `style.css` — responsive premium design
- `script.js` — product catalog and category filtering
- `assets/` — product images extracted from the product PDFs supplied for this project

## Publish free with GitHub Pages
1. Create/sign in to a GitHub account.
2. Create a new **public** repository, for example `cartsnap-website`.
3. Upload `index.html`, `style.css`, `script.js`, and the `assets` folder.
4. Open the repository's **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. GitHub will provide the live website URL.

## Add products later
Open `script.js` and add another object to the `products` array with:
- `name`
- `category` (`Car`, `Home`, `Gadgets`, or `Style`)
- `tag`
- `desc`
- `image`
- `link` (your affiliate URL)

Replace an image in `assets/` with a new product image and update its filename in the product object.
