# OTEE AUTOS

A polished automotive website built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

This project was designed as a premium dealership experience with strong conversion flows, clean inventory browsing, detailed vehicle pages, and a structure that can later connect to a real backend such as Supabase, Postgres, or a CMS.

## Live Project

- Demo: [otee-nine.vercel.app](https://otee-nine.vercel.app/)
- Repository: [sxmuel-py/otee](https://github.com/sxmuel-py/otee)

## What It Includes

- Homepage with premium hero, trust signals, featured inventory, testimonials, and clear CTAs
- Vehicle inventory page with filtering, sorting, and search
- Dynamic vehicle detail pages with image gallery, specs, inquiry actions, and similar cars
- About and Contact pages built around credibility and lead generation
- Reusable component structure for cards, sections, forms, and layout
- Local mock inventory data that can be swapped for a database later
- SEO metadata, sitemap, robots, and semantic page structure
- Responsive layouts for mobile, tablet, and desktop

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Project Structure

```text
app/
  about/                  About page
  contact/                Contact page
  inventory/              Inventory listing and dynamic vehicle routes
  layout.tsx              Root layout and metadata
  page.tsx                Homepage

components/
  cars/                   Vehicle cards, featured listings, inventory browser
  contact/                Contact form and contact UI
  home/                   Homepage sections
  layout/                 Navbar and footer
  sections/               Shared CTA and section-level UI
  ui/                     Reusable UI primitives

data/
  inventory.ts            Local mock inventory dataset

lib/
  site.ts                 Site-wide business details and config
  utils.ts                Formatting and helper utilities
```

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

## Key Files To Customize

- Inventory data: `data/inventory.ts`
- Business contact details: `lib/site.ts`
- Homepage composition: `app/page.tsx`
- Navigation and footer: `components/layout/`

## Why This Project Matters

This repo is meant to demonstrate product thinking as much as UI implementation:

- translating a business brief into a real customer-facing website
- building reusable front-end architecture instead of a one-off landing page
- balancing design polish, responsiveness, and maintainability
- structuring mock data so the app can evolve into a full production stack later

## Notes

- Vehicle images currently use remote placeholder images
- The current data layer is local and intentionally simple for fast iteration
- The project can be extended with Supabase, admin inventory management, booking/inquiry storage, and real CMS content
