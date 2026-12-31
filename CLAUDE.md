# Portfolio website: Muhammad Qanit Al-Hijran

Static site (HTML, CSS, vanilla JS), no build step. Live: https://muhammad-qanit.vercel.app
(Vercel project `muhammad-qanit`; deploy with `vercel deploy --prod --yes`).

- `index.html`: page sections, in English.
- `main.js`: project, certificate and award data at the top; folders, modal, background, nav below.
- `i18n.js`: Indonesian text, keyed by the exact English text. When an English sentence changes, change its key too.
- `style.css`: dark theme only.
- `dashboard/*.html`: self-contained data dashboards (earthquakes, food prices, card fraud), in Indonesian; linked from their project entries in `main.js`.
- `assets/hero.jpg`: the user's photo as a silhouette (cover).

Preview helpers: `?lang=id|en`; `?shot` renders without animation; `?shot&detail=N` opens a project; `?shot&folder=N` opens a folder.


