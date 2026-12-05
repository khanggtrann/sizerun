# sizerun

> A headless React component for B2B wholesale ordering — a size × color variant matrix with pooled tiered pricing.

## The problem

A buyer orders 24 tees: 6 Black/M, 6 White/L, 6 Navy/S, 6 Grey/XL.

**Without pooled pricing:** each variant sits in the 1–11 tier at $10.00 → **$240**

**With pooled pricing** (sizerun): all 24 units count together, hitting the 12–47 tier at $8.50 → **$204**

That's a $36 saving — and the right behaviour for every wholesale brand.

## Status

Pre-alpha · building in public · v1 late January 2027

## Planned features

- Pooled tiered pricing (tiers apply to total style quantity, not per variant)
- Mix-and-match MOQ (minimum order quantity across a style, not per SKU)
- Case-pack multiples (e.g. XS only ships in multiples of 6)
- Stock limits per variant
- Spreadsheet-like keyboard navigation
- Paste from Excel / Google Sheets
- Full accessibility (WCAG 2.1 AA)
- Medusa adapter
- shadcn-compatible component registry

## How I build it

This project is built in public using AI coding tools — primarily [Grok Build](https://grok.com) alongside Claude Code.

## Run locally

```bash
# Requires Node 20+ and pnpm 9+
pnpm install
pnpm dev        # → http://localhost:3000
pnpm test       # run unit tests
pnpm build      # production build of all packages
```

## License

MIT © Arron Rowe
