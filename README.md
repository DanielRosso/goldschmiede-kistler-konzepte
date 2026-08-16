# Goldschmiede Kistler – drei Website-Konzepte

Statische, responsive Präsentationsseiten für GitHub Pages. Alle drei Varianten enthalten die vollständigen Kistler-Themenwelten, echte Bilder der bestehenden Website und eine interaktive Termin-Demo:

- `/a/` – Atelier Noir
- `/b/` – Swiss Mineral
- `/mix/` – Kombination aus beiden Richtungen

Die Terminbuchung ist eine rein lokale Demo. Es werden keine Daten versendet und noch keine Kalendertermine angelegt.

## Gestaltung und Barrierefreiheit

- Originale Kistler-Motive für Trauringe, Verlobungsringe, Arabella, Schmuck, Service und Handwerk
- Lokal gehostete Schriften: Cormorant, Manrope und IBM Plex Sans
- Semantische Überschriften- und Navigationsstruktur
- Tastaturbedienung, sichtbare Fokuszustände und Skip-Link
- Beschriftete Formulare, nativer Dialog und verständliche Fehlermeldungen
- Responsive Layouts ohne horizontalen Seitenüberlauf
- Unterstützung für reduzierte Bewegung und Windows-Kontrastmodus

Die Font-Lizenzen liegen unter `assets/fonts/`. Vor einer produktiven Übernahme müssen Texte, Bildrechte, Datenschutz, Impressum und die konkrete WCAG-/EAA-Konformität gemeinsam mit dem Betreiber final geprüft werden.

## Lokal ansehen

```sh
npm run build
npm run dev
```

Anschliessend `http://127.0.0.1:4173/` öffnen.

## Veröffentlichung

Der Workflow `.github/workflows/pages.yml` erzeugt bei einem Push auf `main` das statische `_site`-Paket und veröffentlicht es über GitHub Pages. Im Repository muss unter **Settings → Pages → Build and deployment** die Quelle **GitHub Actions** gewählt sein.
