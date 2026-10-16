# Bambu Training: homepage redesign

A redesign of https://www.bambutraining.com/ in Next.js 16 and Tailwind 4. It reuses the original assets, copy, fonts and palette.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live

- `content/site.ts`: all copy, prices, Stripe, Calendly and footer links, and image imports. Edit text here, not in components.
- `components/`: one file per section (Nav, Hero, Intro, Programs, SuccessStory, Team, Pricing, Testimonials, FinalCta, Footer).
- `assets/`: the original images from the Webflow CDN, served through `next/image` as AVIF/WebP.
- `app/globals.css`: brand tokens (`ink`, `shell #dccab7`, `sand #bfb2a1`, `mist`, and so on).

## Fonts

- **Poppins** is the headline and body face, as on the live site. It is self-hosted through `next/font`.
- **Soleil** is used for eyebrows, labels and footer links. It loads from Bambu's Adobe Fonts kit `aty1mlg`, which only serves on domains allowed in that kit (bambutraining.com). On localhost or preview URLs it falls back to Poppins. To preview Soleil elsewhere, add the domain to the kit in Adobe Fonts.
