# Ezhil Clinic Website

Bilingual (English + Tamil) website for **Ezhil Clinic** — Child Health, Vaccination & Skin Care in Saibaba Colony, Coimbatore.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/en`.

## Clinic photos

Photos are optimized WebP + JPEG in `public/images/`. To re-optimize after replacing source files:

```bash
npm run optimize-images
```

## SEO & going live

1. Update `siteUrl` in `src/config/clinic.ts` to your real domain.
2. Deploy to [Vercel](https://vercel.com) (import this Git repo).
3. Add your domain in Vercel → Settings → Domains.
4. Register [Google Business Profile](https://business.google.com) with the same address, phone, and hours.
5. Submit sitemap: `https://yourdomain.com/sitemap.xml` in Google Search Console.

SEO is built in (meta tags, Open Graph, JSON-LD, sitemap, bilingual URLs, local keywords). Ranking #1 takes time and depends on reviews, backlinks, and Google Business — not guaranteed by the site alone.

## Pages

- `/en` / `/ta` — Home
- `/en/services` — All services
- `/en/about` — Dr. M. Selvaraj
- `/en/gallery` — Clinic photos
- `/en/contact` — Contact & map
