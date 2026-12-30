# Twisted Bliss Wholesale Catalogue

A product catalogue for wholesale buyers of Twisted Bliss crochet flowers. Each product shows its retail price and the lower prices for orders of 10, 20 and 50 or more.

**Live:** https://catalogue-pied.vercel.app

Built with React, TypeScript, Vite and Tailwind CSS.

## Features

- Search by product name or SKU
- Prices by order quantity
- Ordering, payment and customization terms
- Works on phones and desktops

## Run it

Needs Node.js 20.19 or newer. No API key or `.env` file is needed.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # type check
npm run build      # production build in dist/
npm run preview    # serve that build locally
```

## Update the catalogue

Products are in the `MOCK_PRODUCTS` list in `src/App.tsx`:

| Field | Meaning |
|---|---|
| `name`, `description`, `sku` | Shown on the card |
| `image` | Image URL |
| `retailPrice` | Price for one |
| `priceMoq10`, `priceMoq20Plus`, `priceMoq50Plus` | Price each at those quantities |

Contact details and ordering terms are in the same file. The card layout is in `src/components/ProductCard.tsx`.

## License

Copyright (c) Swayam Gupta. Source-available and free to use for any purpose. You may change your own copy and send pull requests, but you may not copy the code into another project or use it to build a clone. See [LICENSE](LICENSE) for the full terms.
