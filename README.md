# ALBAY — Cultural Heritage, Tourism & Festival Guide

A minimalist, responsive travel guide to Legazpi City and Albay, Bicol, Philippines. Explore Mayon Volcano, historic landmarks, local festivals, Bicolano traditions, and practical visitor information.

## Features

- Four static routes: Home, Landmarks, Festivals, and Visit.
- Responsive navigation with active-page indication, mobile menu, and skip link.
- Light and dark themes with a saved preference in `localStorage` and an early theme initialization to reduce flicker.
- Reusable Astro components and data-driven landmark and festival cards.
- GSAP and ScrollTrigger reveals, card motion, and a scroll progress indicator, disabled for reduced-motion preferences.
- Accessible inquiry form with client-side validation and clear feedback. The demo does not transmit or store submissions.
- Original destination photographs hosted on Wikimedia Commons, with credits and source links in the interface.

## Technology

- Astro 7
- Tailwind CSS v4 through `@tailwindcss/vite`
- GSAP 3 and ScrollTrigger
- JavaScript, HTML, and CSS
- Static output suitable for Vercel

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
│   ├── festivals.astro
│   ├── index.astro
│   ├── landmarks.astro
│   └── visit.astro
├── scripts/
│   └── animations.js
└── styles/
    └── global.css
```

## Getting started

Requirements: Node.js `>=22.23.4` and npm.

```sh
npm install
npm run dev
```

The development server is available at `http://localhost:4321`.

## Build and preview

```sh
npm run build
npm run preview
```

Astro generates a static site in `dist/`. No server-side adapter is required for the guide as currently implemented.

## Deployment

- GitHub repository: `https://github.com/<your-account>/<your-repository>`
- Vercel deployment: `https://<your-project>.vercel.app`

Import the repository into Vercel and use the standard Astro settings (`npm run build`, output directory `dist`). No environment variables or backend services are required.

## Image credits

Images are loaded from Wikimedia Commons and linked in the site to their original file descriptions. Credit the photographers and follow the license listed on each file page if reusing the images:

- “Mayon Volcano and the Sleeping Lion” — Chrizluminario, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mayon_Volcano_and_the_Sleeping_Lion.jpg), CC BY-SA 4.0.
- “CAGSAWA RUINS” — Tomas Tam, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CAGSAWA_RUINS.jpg), attribution terms are listed on the file page.
- “Nuestra Señora de la Porteria Church, Daraga, Albay” — Dexbaldon, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Nuestra_Se%C3%B1ora_de_la_Porteria_Church,_Daraga,_Albay.jpg), CC BY-SA 4.0.
- “Sumlang Lake” — Maffeth Opiana, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sumlang_Lake.jpg), CC BY-SA 4.0.
- “Mayon Volcano View at Hoyop-Hoyopan Cave” — Christopher Punzalan, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mayon_Volcano_View_at_Hoyop-Hoyopan_Cave.jpg), CC BY-SA 4.0.
- “Ligñon Hill Nature Park” — Dexbaldon, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lig%C3%B1on_Hill_Nature_Park.jpg), CC BY-SA 4.0.
- “Magayon Festival” — Dexbaldon, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Magayon_Festival.jpg), CC BY-SA 4.0.

Festival periods on this site are typical seasonal guidance, not confirmed schedules. Always verify current dates, activities, and travel restrictions with the appropriate local authorities.
