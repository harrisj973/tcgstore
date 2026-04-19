
# enlightenedtcg24 Next.js Starter

## Suggested stack
- Next.js 14+ with App Router.
- TypeScript.
- Tailwind CSS.
- Stripe for payments.
- Sanity, Shopify, or Supabase for product data.

## Folder structure
```txt
app/
  layout.tsx
  page.tsx
  shop/page.tsx
  product/[slug]/page.tsx
  cart/page.tsx
  checkout/page.tsx
components/
  Header.tsx
  Footer.tsx
  ProductCard.tsx
  FilterBar.tsx
  PriceTag.tsx
lib/
  products.ts
  cart.ts
  format.ts
public/
  images/
```

## Core pages
- Home: featured drops, category cards, newsletter signup.
- Shop: filters by game, set, rarity, price, condition.
- Product page: gallery, description, price, condition, add to cart.
- Cart: quantity controls, shipping estimate, coupon field.
- Checkout: address, shipping, payment, order review.

## Data model
- id
- slug
- name
- game
- set
- type
- rarity
- condition
- price
- images
- description
- quantity
- tags
- featured

## Key features
- Search bar with autosuggest.
- Filter chips for games and product types.
- Wishlist and recently viewed items.
- Trust badges and store policy sections.
- SEO-friendly product pages.

## Recommended homepage sections
- Hero banner.
- Featured drops.
- Shop by game.
- Best sellers.
- Why buy from us.
- Email signup.
