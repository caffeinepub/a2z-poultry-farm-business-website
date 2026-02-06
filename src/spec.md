# Specification

## Summary
**Goal:** Replace the existing poultry-farm website with a demo cosmetics/gift shop e-commerce website for “Paramount Fashion & Gift Corner,” using the uploaded shop screenshots as site visuals and keeping all user-facing text in English.

**Planned changes:**
- Replace current frontend pages/components so the app root renders the cosmetics e-commerce demo site (Home, Shop/Catalog, Categories, Cart, Checkout, and About/Contact).
- Add responsive navigation (desktop + mobile) with working routes and a Checkout route available when the cart has items.
- Create a demo product catalog (~30 items) spanning multiple cosmetics categories, with search and category filtering; add Product Details routes with “Add to Cart”.
- Implement cart functionality: add/remove items, quantity updates, subtotal calculation, and persistence across refreshes (local storage).
- Implement checkout flow: collect customer details (name, phone, address), validate inputs, create an order, and show an order confirmation/receipt screen.
- Add payment options in checkout: “Online Payment” (Stripe Checkout test mode via configuration) plus a “Demo Payment” fallback when Stripe isn’t configured.
- Extend the single Motoko backend actor to store/serve products and orders in stable state (list products, get product, create order, get order).
- Add upgrade-safe migration logic so existing stable state from the previous app doesn’t trap and the new cosmetics state initializes cleanly.
- Apply a cohesive cosmetics/gift-shop visual theme (colors/typography/components) with a polished mobile-first layout.
- Add a centralized site configuration module for shop name, tagline, address/location text, phone number, opening hours, and optional maps link; render these consistently in header/footer/contact sections.
- Use the uploaded images (Screenshot_20260206-171704.png, Screenshot_20260206-171722.png, Screenshot_20260206-171658.png, Screenshot_20260206-171714.png) as on-site visuals (e.g., hero/gallery/about) and as placeholders where needed for products.

**User-visible outcome:** Users can browse a cosmetics product catalog, search/filter by category, view product details, add items to a cart, proceed through checkout with payment selection (Stripe if configured or demo payment), and receive an order confirmation; the site displays consistent shop information and uses the uploaded shop screenshots throughout.
