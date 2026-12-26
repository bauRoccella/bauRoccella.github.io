# Bautista Roccella Elizalde · sitio personal

Sitio estático hecho con Astro 5. Español en `/`, inglés en `/en/`.

## Comandos

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview  # sirve dist/
```

## Dónde está cada cosa

- `src/data/content.ts`: todos los textos en ES y EN, links (LinkedIn, GitHub, mail, CV).
- `src/components/Site.astro`: la página (setlist, temas, lados B, rider, bis, contacto).
- `src/components/Trace.astro` + `src/data/trace.json`: 3 horas reales del dataset AMPR (9 sep 2026, 05:00 a 08:00, promedios de 10 s).
- `src/styles/global.css`: tokens de color y tipografía en `:root`.
- `public/cv/`: CV en PDF (ES y EN). Ojo: incluyen tu teléfono.
- `public/img/`: fotos del tablero con el Shelly y de la Raspberry Pi (de las figuras del PFI).

## Deploy

1. Subí el repo a GitHub.
2. En Vercel, Netlify o Cloudflare Pages: importá el repo. Build `npm run build`, carpeta de salida `dist`.
3. Conectá tu dominio y completá `site` en `astro.config.mjs`.
