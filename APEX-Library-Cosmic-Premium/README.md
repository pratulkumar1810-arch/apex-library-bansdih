# APEX Library — Cosmic Premium Website

A mobile-first React + Vite website for **APEX Library, Bansdih, Ballia**. The interface uses a premium cosmic visual system, responsive cards, minimal motion, and a 3D universe background on both mobile and desktop, tuned for each screen size.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite. Build the production version with:

```bash
npm run build
```

## Main routes

| Route | Purpose |
| --- | --- |
| `#/` | Home, live seat availability, notices, events, enquiry modal |
| `#/facilities` | Facilities and study rules |
| `#/shifts` | Mobile-friendly shift cards and fee plans |
| `#/admission` | Five-step admission process |
| `#/gallery` | Feature gallery with keyboard-friendly lightbox |
| `#/contact` | Contact details, enquiry form and map |
| `#/dashboard` | Student enquiry status and referral card |
| `#/admin` | Seat control and locally stored enquiry management |

## Admin access

- URL: `#/admin`
- Password: `apex2025`

The included admin panel manages seat occupancy and enquiry statuses stored in the browser's local storage. For real multi-device admin access, connect it to a secure backend/database before publishing.

## Key details used in the website

- Phone & WhatsApp: **6393361125**
- Address: **Bansdih Maniyar Road, Near Rudra Bharat Gas Office, Bansdih, Ballia, Uttar Pradesh**
- Google Maps: <https://maps.app.goo.gl/xodnSFtjkzM1ykuu9>
- Plans: ₹450/month onward + ₹100 one-time registration

## Design and performance

- Cosmic palette: violet, cyan, nebula purple, gold highlights
- 3D star field, planets, nebula and shooting star on desktop and mobile
- Mobile WebGL tuning keeps the same cosmic visual experience with an optimized star density
- Lazy-loaded pages and 3D scene so the initial mobile bundle stays smaller
- Responsive navigation, responsive forms/cards, safe-area friendly mobile CTAs
- Respects `prefers-reduced-motion`
