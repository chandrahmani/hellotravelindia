# Hello Travel India

An editorial Next.js homepage and reusable design foundation for a boutique Kashmir tour and private cab operator.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Use `pnpm typecheck`, `pnpm lint`, and `pnpm build` to verify the project.

Set `NEXT_PUBLIC_SITE_URL` to the business's canonical domain before launch. The same URL is used for canonical metadata, sitemap, robots, and structured data.

Business details and destination names live in `src/data/business.ts`. The enquiry form opens WhatsApp with a prefilled message to the primary business phone.

The supplied official logo is kept unchanged at `public/brand/hello-travel-india.png`. `BrandLogo` adapts the full lockup for the header and footer, while the favicon and generated Open Graph image provide compact and share-card treatments.
