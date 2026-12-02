# Shelter Group — website

Next.js (App Router, TypeScript, Tailwind v4) site for Shelter Group, built on the Fernora template's
layout, motion and responsive behaviour, with content and photography from shelterbuilders.co.in.
There is no intro/loader animation; the door transition only plays when moving between pages.

## Run (port 3005)

```bash
npm install
npm run dev      # http://localhost:3005
npm run build && npm start
```

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero (Shelter One with hotspots) · About · Nodes bento · Our promise (zoom) · Projects deck · Where we build · Amenities curtain · Portfolio sheets · Numbers · Testimonials · Location split · FAQ · CTA |
| `/about` | Timeline · Nodes · Numbers · Testimonials |
| `/projects` | Filter by Ongoing / Ready / Delivered and by area (`?area=taloja` etc.) |
| `/projects/[slug]` (18) | Gallery, key facts, specs, amenities, lightbox gallery, connectivity, brochure + RERA |
| `/contact` | 4-step enquiry (details → project → budget → timeline); accepts `?project=&config=&brochure=1` |
| `/faq`, `/privacy`, `/disclaimer` | |

## Where things live

- **All content**: `src/lib/data.ts` (contact details, projects, amenities, connectivity, testimonials, FAQs).
- **Images**: `public/images` (2400px), `public/images/md` (1100px), `public/images/sm` (480px), all WebP; helper in `src/lib/images.ts`.
- **Riverside brochure**: `public/docs/shelter-riverside-brochure.pdf`.
- **Styles**: template styles in `src/app/site.css`; Shelter additions in `src/app/shelter.css`; colours in `src/app/globals.css`.

## To do before launch

- The enquiry form has no backend: on submit it shows the thank-you screen with Call and a WhatsApp
  button pre-filled with the enquiry. Connect it to email/CRM in `src/components/sections/Enquiry.tsx`.
- No photo exists for Shelter View (the live site's image link is broken); it uses a branded placeholder.
