# Vedic Care — Ayurvedic Haircare Storefront

A calm, editorial e-commerce storefront for **Vedic Care**, an Ayurvedic haircare brand rooted in traditional Indian botanicals. Built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **lucide-react**.

**Live Demo:** https://vedic-care-zeta.vercel.app

## Features

- **Editorial Design System:** Warm ivory (`#fcfaf6`, `#f8f5ee`), forest green (`#1f3d2b`), sage (`#eef1ea`), sand (`#e5d8c5`), and gold (`#c6a66a`) palette paired with **Playfair Display** and **Inter** typography.
- **Full Multi-View SPA (Hash Routing):**
  - `#home` — Hero split showcase, trust strip, bestsellers grid, shop-by-concern band, ingredient edit, brand story split, testimonials, and newsletter signup.
  - `#shop` & `#shop/:concern` — Category filter pills, 5 filter/sort dropdowns, live count readout, filter reset, and Load More.
  - `#product/:id` — Product detail page with interactive thumbnail gallery, quantity stepper, wishlist toggle, `Add to Cart` / `Buy Now`, 4 expandable accordions, customer review summary, and related products.
  - `#story` — Brand heritage story and philosophy.
  - `#ingredients` — Botanical index featuring Amla, Bhringraj, Brahmi, Hibiscus, and Coconut Oil with sourcing notes.
  - `#quiz` — Interactive 4-step Hair Quiz with personalized routine recommendations.
  - `#contact` — Contact form, customer care details, and expandable FAQ accordion.
  - `#cart` — Shopping bag persisted in `localStorage`, complimentary shipping progress bar (₹999 threshold), preview promo code support (`AYURVEDA10`), and preview checkout confirmation.
- **Global Search & Wishlist Modals:** Instant product/concern search dialog, locally persisted wishlist modal, Shipping & Privacy info modals, and toast notifications.
- **Accessibility & SEO:** Skip-to-content link, semantic landmarks, dynamic per-route `<title>`, Open Graph / Twitter Card metadata, and a styled 404 fallback route.

## Tech Stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vitejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [lucide-react](https://lucide.dev/)

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

## Project Structure

```text
src/
├── components/   # Header, Footer, ProductCard, Modals, TrustStrip, IngredientGrid, Icons
├── context/      # StoreContext (cart, wishlist, modals, toasts persisted in localStorage)
├── data/         # Product catalog, ingredients, testimonials, quiz questions, FAQs
├── pages/        # Home, Shop, ProductDetail, Story, Ingredients, Quiz, Contact, Cart, NotFound
├── App.tsx       # Hash router, dynamic page titles, skip link, layout shell
├── index.css     # Tailwind v4 theme tokens and base styles
└── main.tsx      # Entry point
public/
├── favicon.png
├── robots.txt
└── images/       # Local WebP product & editorial photography
```

## Note

This is a storefront preview — checkout, newsletter signup, and contact form submissions are simulated client-side with no backend or payment processing.
