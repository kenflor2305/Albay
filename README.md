# ALBAY — Cultural Heritage, Tourism & Festival Guide

A minimalist, responsive travel guide to Legazpi City and Albay, Bicol, Philippines. Explore Mayon Volcano, historic landmarks, local festivals, Bicolano traditions, and practical visitor information.

## Features

- Four main routes: Home, Landmarks, Festivals, and Visit, plus inquiry confirmation and error pages.
- Responsive navigation with active-page indication, mobile menu, and skip link.
- Light and dark themes with a saved preference in `localStorage` and an early theme initialization to reduce flicker.
- Reusable Astro components and data-driven landmark and festival cards.
- GSAP and ScrollTrigger reveals, card motion, and a scroll progress indicator, disabled for reduced-motion preferences.
- Accessible inquiry form with server-side validation, a spam honeypot, and email delivery through Resend.
- Vercel server endpoint for inquiries, with a branded HTML email, plain-text fallback, and the visitor's address configured as Reply-To.
- Destination photographs with credits and source links in the interface.

## Technology

- Astro 7
- Tailwind CSS v4 through `@tailwindcss/vite`
- GSAP 3 and ScrollTrigger
- Resend email API and the Astro Vercel adapter
- JavaScript, HTML, and CSS
- Vercel deployment with on-demand contact form handling

## Color palette

| Name | Hex |
| --- | --- |
| Volcanic Ash White | `#F5F3EE` |
| Basalt Black | `#202020` |
| Lava Crimson | `#A83227` |
| Lava Amber | `#E69A38` |
| Warm Sand | `#D9C6A5` |
| Deep Charcoal | `#292929` |

## Project structure

```text
src/
├── components/
│   ├── ContactForm.astro
│   ├── FestivalCard.astro
│   ├── Footer.astro
│   ├── Header.astro
│   ├── LandmarkCard.astro
│   ├── PageHeader.astro
│   └── Section.astro
├── data/
│   ├── festivals.js
│   └── landmarks.js
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   ├── api/
│   │   └── contact.js
│   ├── error.astro
│   ├── festivals.astro
│   ├── index.astro
│   ├── landmarks.astro
│   ├── thanks.astro
│   └── visit.astro
├── scripts/
│   └── animations.js
└── styles/
    └── global.css
```

## Getting started

Requirements: Node.js `>=22.23.4` and npm.

Copy `.env.example` to `.env`, then set your Resend API key and the recipient email registered with Resend. The contact route requires both values; without them it logs a server configuration error and redirects to the error page. Keep `.env` out of version control.

```sh
npm install
npm run dev
```

The development server is available at `http://localhost:4321`.
`npm run preview` is a compatibility alias for `npm run dev`; it starts Astro's development server and is not a preview of the production build. The Vercel adapter does not support `astro preview`.

## Build

```sh
npm run build
```

The Vercel adapter prepares the site for deployment and enables the server-side `/api/contact` route.

## Deployment

- GitHub repository: `https://github.com/<your-account>/<your-repository>`
- Vercel deployment: `https://<your-project>.vercel.app`

Import the repository into Vercel and use `npm run build`. In Project Settings → Environment Variables, set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` for the production environment, then redeploy. The API key is read only by the server and is never exposed to the browser. Resend's `onboarding@resend.dev` test sender can only deliver to the email address registered with Resend.

## Image credits

Most destination images are loaded from Wikimedia Commons and linked to their original file descriptions. Credit the photographers and follow the license listed on each file page if reusing the images:

- “Mayon Volcano and the Sleeping Lion” — Chrizluminario, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mayon_Volcano_and_the_Sleeping_Lion.jpg), CC BY-SA 4.0.
- “CAGSAWA RUINS” — Tomas Tam, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CAGSAWA_RUINS.jpg), attribution terms are listed on the file page.
- “Nuestra Señora de la Porteria Church, Daraga, Albay” — Dexbaldon, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Nuestra_Se%C3%B1ora_de_la_Porteria_Church,_Daraga,_Albay.jpg), CC BY-SA 4.0.
- “Sumlang Lake” — Maffeth Opiana, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sumlang_Lake.jpg), CC BY-SA 4.0.
- “Mayon Volcano View at Hoyop-Hoyopan Cave” — Christopher Punzalan, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mayon_Volcano_View_at_Hoyop-Hoyopan_Cave.jpg), CC BY-SA 4.0.
- “Ligñon Hill Nature Park” — Dexbaldon, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lig%C3%B1on_Hill_Nature_Park.jpg), CC BY-SA 4.0.
- “Magayon Festival” — Dexbaldon, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Magayon_Festival.jpg), CC BY-SA 4.0.
- Sarung Banggi Festival photograph — hosted by [Vera Files](https://verafiles.org/wp-content/uploads/2014/05/Twilight-scene-from-the-Sarung-Banggi-Festival-in-Sto.-Domingo-Albay..jpg).
- Ibalong and Tabak Festival images — supplied image URLs; source and usage rights should be confirmed before reuse.

Festival periods on this site are typical seasonal guidance, not confirmed schedules. Always verify current dates, activities, and travel restrictions with the appropriate local authorities.
