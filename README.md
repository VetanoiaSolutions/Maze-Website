# Maze Website

Bilingual (Arabic RTL / English LTR) brand and product showcase website for **Maze** by MGM Technology: chargers, cables, mice and keyboards.

## Stack

- React 19 + TypeScript + Vite
- React Router (routes prefixed by language: `/ar/...`, `/en/...`; Arabic is the default)
- Tailwind CSS v4 (design tokens in `src/index.css`)
- Fonts: Barlow / Barlow Condensed (English), Thmanyah Sans (Arabic, self-hosted in `public/fonts`)

## Pages

Home · Products (filters + search) · Product detail · Wholesale (B2B form) · Find a store · Warranty check · About · Contact

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Notes

- Forms and the warranty lookup are front-end only for now (no backend yet).
- Sample data to replace before launch: contact details in `src/config.ts`, dealers in `src/data/dealers.ts`, serials in `src/data/warranty.ts`, and the products marked `sample: true` in `src/data/catalog.ts`.
- Confirm the Thmanyah Sans license allows commercial web embedding.
