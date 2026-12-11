# QA review — It's mylife Jewelry storefront

Review date: 2026-12-11

## Pages reviewed
- `index.html` — storefront home, featured products, category links, search, cart and checkout summary.
- `category.html` — five collections, 20 products per collection, collection search/sort, favorites and cart.
- `custom.html` — gemstone bracelet designer, size rules, bead placement, reset and local save.

## Changes in this revision
- One shared navigation design across all three pages, with matching Athiti typography, balanced spacing and restrained gold borders.
- Consistent footer/navigation on every page.
- Refined ivory, blush and muted-gold visual system with a new decorative frame asset.
- Persistent wishlist shared between the home and category pages; favorite badges reflect saved items.
- Cart count badges and shared cart data across the home/category/custom pages.
- Category search and sorting by featured, price ascending, price descending and name.
- Order guide and FAQ in Thai, English and Chinese.
- Corrected empty-cart shipping calculation so an empty bag does not show a delivery fee.
- Cache-busted CSS and JS URLs to avoid old browser-cached files.

## Checks completed
- JavaScript syntax check passed for `app.js`, `custom-page.js` and the category page's inline script.
- No duplicate HTML IDs found on the three main pages.
- All three pages contain the unified header and a footer.
- All six main navigation links exist on each page.
- All local catalog image references exist.
- All embedded image data URLs decode successfully.
- Catalog contains 20 entries in each of the five categories (100 product entries total).
- No broken local HTML links found.

## Important limits
This is still a static storefront. Cart and wishlist are stored in the visitor's browser. The delivery form creates a copyable order summary; it does not create a server-side order, take online payment, notify the shop automatically, or book a courier. Those functions require a backend, a selected payment provider and shipping-provider credentials. Product catalog photos are illustrative and some designs reuse catalog images; replace them with the exact product photos before taking real orders.

## Test scope
The code and static assets were audited. A full live browser test against the deployed Render site was not possible from this editing environment. Upload this package to the GitHub repository and verify the deployed pages and checkout flow before opening the store to customers.
