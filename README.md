# Goldschmiede Kistler – drei Website-Konzepte

Statische, responsive Präsentationsseiten für GitHub Pages:

- `/a/` – Atelier Noir
- `/b/` – Swiss Mineral
- `/mix/` – Kombination aus beiden Richtungen

Die Terminbuchung ist eine rein lokale Demo. Es werden keine Daten versendet und noch keine Kalendertermine angelegt.

## Lokal ansehen

```sh
npm run build
npm run dev
```

Anschliessend `http://127.0.0.1:4173/` öffnen.

## Veröffentlichung

Der Workflow `.github/workflows/pages.yml` erzeugt bei einem Push auf `main` das statische `_site`-Paket und veröffentlicht es über GitHub Pages. Im Repository muss unter **Settings → Pages → Build and deployment** die Quelle **GitHub Actions** gewählt sein.
