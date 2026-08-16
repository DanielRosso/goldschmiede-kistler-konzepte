import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const variants = {
  a: {
    theme: "theme-a",
    label: "A · Atelier Noir",
    eyebrow: "Goldschmiede Wetzikon",
    title: "Ringe, die Geschichten tragen.",
    intro: "Persönlich entworfen und von Hand im eigenen Atelier gefertigt – für Schmuckstücke, die mit dem Leben schöner werden.",
    note: "Emotional · handwerklich · exklusiv",
    sectionTitle: "Ausgewählte Geschichten",
    atelierTitle: "Von der Idee bis zum letzten Schliff",
    atelierCopy: "Im Atelier entstehen Einzelstücke mit Charakter. Material, Form und Oberfläche werden gemeinsam entwickelt – ruhig, persönlich und ohne Zeitdruck."
  },
  b: {
    theme: "theme-b",
    label: "B · Swiss Mineral",
    eyebrow: "01 / Wetzikon",
    title: "Präzision für ein Leben lang.",
    intro: "Beratung, Gestaltung und Handwerk – transparent von der ersten Idee bis zum fertigen Schmuckstück.",
    note: "Klar · präzise · zeitgemäss",
    sectionTitle: "Ringe / Kollektionen",
    atelierTitle: "Handwerk, sichtbar gemacht",
    atelierCopy: "Jeder Entwurf folgt einem nachvollziehbaren Prozess. Sie sehen Materialien, Varianten und Entscheidungen, bevor Ihr Schmuckstück gefertigt wird."
  },
  mix: {
    theme: "theme-mix",
    label: "C · Atelier × Präzision",
    eyebrow: "Goldschmiede Kistler · Wetzikon",
    title: "Persönliche Ringe. Präzise gefertigt.",
    intro: "Die Wärme eines persönlichen Ateliers trifft auf einen klaren, modernen Beratungsprozess.",
    note: "Nahbar · hochwertig · strukturiert",
    sectionTitle: "Stücke mit Bedeutung",
    atelierTitle: "Ihre Geschichte, unser Handwerk",
    atelierCopy: "Wir nehmen uns Zeit für das, was Ihnen wichtig ist, und führen Sie klar durch Materialwahl, Entwurf und Fertigung."
  }
};

const escapeHtml = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function page(v, key) {
  const otherLinks = Object.entries(variants).map(([slug, item]) =>
    `<a href="../${slug}/"${slug === key ? ' aria-current="page"' : ""}>${escapeHtml(item.label)}</a>`
  ).join("");

  return `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Konzept ${escapeHtml(v.label)} für die Website der Goldschmiede Kistler in Wetzikon.">
  <meta name="theme-color" content="${key === "a" ? "#120f0d" : key === "b" ? "#fbf8f4" : "#171310"}">
  <title>${escapeHtml(v.label)} | Goldschmiede Kistler</title>
  <link rel="stylesheet" href="../styles/site.css">
</head>
<body class="${v.theme}">
  <a class="skip-link" href="#main">Zum Inhalt springen</a>
  <div class="concept-bar" aria-label="Designvarianten">
    <span>Konzeptansicht</span>
    <nav>${otherLinks}</nav>
  </div>
  <header class="site-header">
    <a class="brand" href="#top" aria-label="Goldschmiede Kistler Startseite">KISTLER</a>
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="site-nav">Menü</button>
    <nav class="site-nav" id="site-nav" aria-label="Hauptnavigation">
      <a href="#ringe">Trauringe</a>
      <a href="#arabella">Arabella</a>
      <a href="#service">Service</a>
      <a href="#atelier">Atelier</a>
      <a href="#kontakt">Kontakt</a>
    </nav>
    <button class="button button-primary header-booking" type="button" data-open-booking>Termin</button>
  </header>

  <main id="main">
    <section class="hero" id="top">
      <div class="hero-copy reveal">
        <p class="eyebrow">${escapeHtml(v.eyebrow)}</p>
        <h1>${escapeHtml(v.title)}</h1>
        <p class="lead">${escapeHtml(v.intro)}</p>
        <div class="hero-actions">
          <button class="button button-primary" type="button" data-open-booking>Termin vereinbaren</button>
          <a class="button button-secondary" href="#ringe">Ringe entdecken</a>
        </div>
        <p class="concept-note">${escapeHtml(v.note)}</p>
      </div>
      <figure class="hero-visual reveal">
        <img src="../assets/kistler-atelier-hero-800.jpg" width="800" height="800" alt="Drei handgefertigte Ringe auf einer Werkbank im Goldschmiedeatelier">
        <figcaption>Entwurf und Fertigung in Wetzikon</figcaption>
      </figure>
    </section>

    <section class="section rings" id="ringe">
      <div class="section-heading reveal">
        <p class="eyebrow">02 / Auswahl</p>
        <h2>${escapeHtml(v.sectionTitle)}</h2>
        <p>Jedes Stück beginnt mit einem Gespräch und wird für seine Trägerinnen und Träger weitergedacht.</p>
      </div>
      <div class="ring-grid">
        <article class="ring-card reveal">
          <img src="../assets/kistler-atelier-hero-800.jpg" width="800" height="800" alt="Detailansicht handgefertigter Trauringe">
          <p class="card-kicker">Märchentrauringe</p>
          <h3>Drei Prinzessinnen</h3>
          <p>Rotgold · Roségold · Brillanten</p>
          <a href="#kontakt">Geschichte ansehen <span aria-hidden="true">→</span></a>
        </article>
        <article class="ring-card reveal" id="arabella">
          <img src="../assets/kistler-atelier-hero-800.jpg" width="800" height="800" alt="Arabella Zauberring aus verschiedenen Goldtönen">
          <p class="card-kicker">Zauberring</p>
          <h3>Arabella</h3>
          <p>Beweglich · wandelbar · persönlich</p>
          <a href="#kontakt">Arabella entdecken <span aria-hidden="true">→</span></a>
        </article>
        <article class="ring-card reveal">
          <img src="../assets/kistler-atelier-hero-800.jpg" width="800" height="800" alt="Individueller Verlobungsring auf der Werkbank">
          <p class="card-kicker">Verlobungsring</p>
          <h3>Ein Versprechen</h3>
          <p>Weissgold · Brillant · Einzelanfertigung</p>
          <a href="#kontakt">Beratung anfragen <span aria-hidden="true">→</span></a>
        </article>
      </div>
    </section>

    <section class="section services" id="service">
      <div class="section-heading reveal">
        <p class="eyebrow">03 / Atelier-Service</p>
        <h2>Was dürfen wir für Sie anfertigen?</h2>
      </div>
      <div class="service-grid">
        <article class="service-card reveal"><span>01</span><h3>Neues aus Altem</h3><p>Erinnerungsstücke und vorhandenes Edelmetall werden zu einem neuen, tragbaren Schmuckstück.</p><button type="button" data-open-booking>Beratung buchen →</button></article>
        <article class="service-card reveal"><span>02</span><h3>Trau- & Verlobungsringe</h3><p>Individuelle Gestaltung, passende Materialien und eine persönliche Anprobe im Atelier.</p><button type="button" data-open-booking>Ringberatung buchen →</button></article>
        <article class="service-card reveal"><span>03</span><h3>Reparatur & Ringgrösse</h3><p>Fachgerechte Reparaturen, Aufarbeitung und Anpassung mit sorgfältiger Vorprüfung.</p><button type="button" data-open-booking>Service-Termin buchen →</button></article>
      </div>
    </section>

    <section class="atelier section" id="atelier">
      <div class="atelier-image reveal"><img src="../assets/kistler-atelier-hero-800.jpg" width="800" height="800" alt="Werkbank und Ringe im Goldschmiedeatelier Kistler"></div>
      <div class="atelier-copy reveal">
        <p class="eyebrow">04 / Das Atelier</p>
        <h2>${escapeHtml(v.atelierTitle)}</h2>
        <p>${escapeHtml(v.atelierCopy)}</p>
        <dl class="facts">
          <div><dt>Ort</dt><dd>Wetzikon ZH</dd></div>
          <div><dt>Fertigung</dt><dd>Im eigenen Atelier</dd></div>
          <div><dt>Beratung</dt><dd>Persönlich nach Termin</dd></div>
        </dl>
      </div>
    </section>

    <section class="section process" aria-labelledby="process-title">
      <div class="section-heading reveal">
        <p class="eyebrow">05 / Ihr Weg zum Schmuckstück</p>
        <h2 id="process-title">Persönlich begleitet. Klar entschieden.</h2>
      </div>
      <ol class="process-list">
        <li class="reveal"><span>01</span><h3>Kennenlernen</h3><p>Ideen, Wünsche, Budget und Zeitrahmen besprechen.</p></li>
        <li class="reveal"><span>02</span><h3>Entwurf</h3><p>Material, Form und Details gemeinsam festlegen.</p></li>
        <li class="reveal"><span>03</span><h3>Fertigung</h3><p>Handwerkliche Umsetzung im Atelier in Wetzikon.</p></li>
        <li class="reveal"><span>04</span><h3>Übergabe</h3><p>Anprobe, letzte Kontrolle und Pflegehinweise.</p></li>
      </ol>
    </section>

    <section class="quote section reveal" aria-label="Kundenstimme">
      <blockquote>«Vom ersten Gespräch bis zu unseren Ringen haben wir uns verstanden und sicher gefühlt.»</blockquote>
      <p>— Anna & Marco, Wetzikon</p>
    </section>

    <section class="contact section" id="kontakt">
      <div class="contact-copy reveal">
        <p class="eyebrow">06 / Kontakt</p>
        <h2>Zeit für Ihre Idee.</h2>
        <p>Wählen Sie für die Demo eine Beratungsart. Der spätere Kalender blockiert automatisch die passende Dauer.</p>
        <address>
          Goldschmiede Kistler<br>
          Wetzikon, Zürcher Oberland<br>
          <a href="tel:+41000000000">Telefon auf Anfrage</a><br>
          <a href="mailto:atelier@goldschmiedekistler.ch">atelier@goldschmiedekistler.ch</a>
        </address>
      </div>
      <div class="contact-card reveal">
        <p class="card-kicker">Termin-Prototyp</p>
        <h3>Welche Beratung passt?</h3>
        <ul>
          <li><span>Kennenlernen</span><strong>30 Min.</strong></li>
          <li><span>Reparatur & Service</span><strong>45 Min.</strong></li>
          <li><span>Umarbeitung</span><strong>60 Min.</strong></li>
          <li><span>Trau- & Verlobungsringe</span><strong>90 Min.</strong></li>
        </ul>
        <button class="button button-primary" type="button" data-open-booking>Termin auswählen</button>
        <small>Demo ohne Kalenderanbindung. Es werden keine Daten versendet.</small>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div><a class="brand" href="#top">KISTLER</a><p>Goldschmiede · Wetzikon</p></div>
    <nav aria-label="Rechtliches"><a href="#">Impressum</a><a href="#">Datenschutz</a><a href="#">Barrierefreiheit</a></nav>
    <p>Website-Konzept · ${escapeHtml(v.label)}</p>
  </footer>

  <dialog class="booking-dialog" id="booking-dialog" aria-labelledby="booking-title">
    <div class="dialog-shell">
      <div class="dialog-header">
        <div><p class="eyebrow">Buchungsdemo</p><h2 id="booking-title">Termin im Atelier</h2></div>
        <button class="icon-button" type="button" data-close-booking aria-label="Terminbuchung schliessen">×</button>
      </div>
      <p class="demo-notice">Platzhalter: Noch keine Verbindung zu einem echten Kalender.</p>
      <ol class="steps" aria-label="Buchungsschritte">
        <li class="is-active">1 <span>Beratung</span></li><li>2 <span>Zeit</span></li><li>3 <span>Kontakt</span></li><li>4 <span>Prüfen</span></li>
      </ol>
      <form id="booking-form">
        <section class="booking-step is-active" data-step="1" aria-labelledby="step-1-title">
          <h3 id="step-1-title" tabindex="-1">Worum geht es?</h3>
          <div class="appointment-types">
            <label><input type="radio" name="appointment" value="Kennenlernen|30" required><span><strong>Kennenlernen</strong><small>Erste Idee unverbindlich besprechen</small><b>30 Min.</b></span></label>
            <label><input type="radio" name="appointment" value="Reparatur & Service|45"><span><strong>Reparatur & Service</strong><small>Schaden und mögliche Arbeiten prüfen</small><b>45 Min.</b></span></label>
            <label><input type="radio" name="appointment" value="Umarbeitung|60"><span><strong>Umarbeitung</strong><small>Vorhandene Stücke neu denken</small><b>60 Min.</b></span></label>
            <label><input type="radio" name="appointment" value="Trau- & Verlobungsringe|90"><span><strong>Trau- & Verlobungsringe</strong><small>Ausführliche Material- und Designberatung</small><b>90 Min.</b></span></label>
          </div>
        </section>
        <section class="booking-step" data-step="2" aria-labelledby="step-2-title" hidden>
          <h3 id="step-2-title" tabindex="-1">Wann passt es?</h3>
          <div class="field-grid">
            <label><span>Datum</span><input type="date" name="date" required></label>
            <label><span>Uhrzeit</span><select name="time" required><option value="">Bitte wählen</option><option>09:00</option><option>10:45</option><option>15:15</option><option>16:45</option></select></label>
          </div>
          <p class="field-hint">Belegte Zeiten und Alternativvorschläge werden später aus dem echten Kalender geladen.</p>
        </section>
        <section class="booking-step" data-step="3" aria-labelledby="step-3-title" hidden>
          <h3 id="step-3-title" tabindex="-1">Wie erreichen wir Sie?</h3>
          <div class="field-grid">
            <label><span>Vor- und Nachname</span><input type="text" name="name" autocomplete="name" required></label>
            <label><span>E-Mail</span><input type="email" name="email" autocomplete="email" required></label>
            <label class="field-wide"><span>Nachricht <small>(optional)</small></span><textarea name="message" rows="4"></textarea></label>
          </div>
        </section>
        <section class="booking-step" data-step="4" aria-labelledby="step-4-title" hidden>
          <h3 id="step-4-title" tabindex="-1">Alles richtig?</h3>
          <dl class="booking-summary" aria-live="polite"></dl>
          <label class="privacy-check"><input type="checkbox" name="privacy" required><span>Ich stimme der Verarbeitung meiner Angaben für die Terminanfrage zu.</span></label>
        </section>
        <section class="booking-success" hidden aria-live="polite">
          <p class="success-mark" aria-hidden="true">✓</p>
          <h3 tabindex="-1">Die Demo-Anfrage ist bereit.</h3>
          <p>In der späteren Umsetzung würde jetzt eine Bestätigung versendet und der Termin im Kalender reserviert.</p>
        </section>
        <p class="form-error" role="alert" hidden>Bitte füllen Sie die markierten Angaben aus.</p>
        <div class="dialog-actions">
          <button class="button button-secondary" type="button" data-booking-back hidden>Zurück</button>
          <button class="button button-primary" type="button" data-booking-next>Weiter</button>
        </div>
      </form>
    </div>
  </dialog>
  <script src="../scripts/site.js"></script>
</body>
</html>`;
}

for (const [key, variant] of Object.entries(variants)) {
  const directory = path.join(root, key);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "index.html"), page(variant, key), "utf8");
}

console.log("Generated concept pages: a, b, mix");
