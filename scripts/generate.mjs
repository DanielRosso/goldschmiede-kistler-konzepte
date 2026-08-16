import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const variants = {
  a: {
    className: "theme-a",
    label: "A · Atelier Noir",
    short: "Atelier Noir",
    eyebrow: "Goldschmiede Kistler · Wetzikon",
    title: "Echte Werte. Von Hand geschaffen.",
    intro: "Individuelle Ringe und Schmuckstücke, entworfen im persönlichen Gespräch und gefertigt im eigenen Atelier.",
    tone: "Emotional · handwerklich · exklusiv"
  },
  b: {
    className: "theme-b",
    label: "B · Swiss Mineral",
    short: "Swiss Mineral",
    eyebrow: "Goldschmiede / Wetzikon / Seit 1983",
    title: "Präzision, die ein Leben begleitet.",
    intro: "Klare Beratung, nachvollziehbare Entscheidungen und meisterhaftes Handwerk – von der ersten Skizze bis zur Übergabe.",
    tone: "Klar · präzise · zeitgemäss"
  },
  mix: {
    className: "theme-mix",
    label: "C · Atelier × Präzision",
    short: "Die Mischung",
    eyebrow: "Persönlich beraten · In Wetzikon gefertigt",
    title: "Ihre Geschichte. Unser Handwerk.",
    intro: "Die Wärme eines persönlichen Ateliers verbindet sich mit einem klaren, modernen Weg zum eigenen Schmuckstück.",
    tone: "Nahbar · hochwertig · strukturiert"
  }
};

const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const productCards = [
  ["Märchentrauringe", "Drei Prinzessinnen", "Rotgold · Roségold · Weissgold · Brillanten", "trauringe-prinzessinnen.jpg", "Detailaufnahme der Märchentrauringe Drei Prinzessinnen"],
  ["Verlobungsringe", "Der Diamant-Solitaire", "Platin · Brillant · individuell ausgewählt", "verlobungsring.jpg", "Verlobungsring aus Platin mit weissem Brillanten"],
  ["Arabella-Zauberring", "Dreh für Dreh anders", "Weissgold · Rotgold · Brillanten", "arabella.jpg", "Wandelbarer Arabella-Zauberring aus mehreren Edelmetallen"]
];

const jewelleryCards = [
  ["Ringschmuck", "Unikate für jeden Tag", "schmuck-ring.jpg", "Ring aus Weissgold mit dunklem Spinell und Brillanten"],
  ["Diamantschmuck", "Licht in seiner klarsten Form", "schmuck-kette.jpg", "Anhänger aus Roségold mit Diamanten und Brillanten"],
  ["Ohrschmuck", "Feine Akzente", "ohrschmuck.jpg", "Ohrschmuck mit Tahitiperlen und Brillanten"],
  ["Carbonschmuck", "Kontrast mit Charakter", "carbonschmuck.jpg", "Ring aus Carbon und Weissgold mit Brillant"],
  ["Goldbengel", "Kleine Kostbarkeiten", "goldbengel.jpg", "Feiner Goldbengel aus Roségold"]
];

const services = [
  ["Goldankauf & Ökogold", "Altgold und Edelmetalle werden transparent geprüft und fair eingeordnet. Auf Wunsch entsteht daraus ein neues Schmuckstück.", "service-goldankauf.jpg", "Goldgranulat und recyceltes Edelmetall", "Kennenlernen|30", "30 Min."],
  ["Schmuckschätzungen", "Eine fachkundige Einschätzung schafft Klarheit über Material, Verarbeitung und den aktuellen Zustand Ihrer Stücke.", "service-schaetzung.jpg", "Weissgoldring mit Turmalin zur Schmuckschätzung", "Kennenlernen|30", "30 Min."],
  ["Neues aus Altem", "Erinnerungsstücke bleiben erhalten und erhalten durch einen neuen Entwurf wieder einen Platz im Alltag.", "service-umarbeitung.jpg", "Umarbeitung eines Rings aus Carbon, Gelbgold und Brillanten", "Umarbeitung|60", "60 Min."],
  ["Reparaturen & Ringgrössen", "Ringe, Fassungen, Ketten und Verschlüsse werden sorgfältig geprüft, aufgearbeitet und fachgerecht angepasst.", "service-reparatur.jpg", "Ringe aus Weissgold und Roségold vor einer Reparatur", "Reparatur & Service|45", "45 Min."]
];

function image(name, alt, className = "") {
  return `<img${className ? ` class="${className}"` : ""} src="../assets/kistler/${name}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
}

function switcher(active) {
  const links = Object.entries(variants).map(([slug, variant]) => `<a href="../${slug}/"${slug === active ? ' aria-current="page"' : ""}><span>${slug === "mix" ? "C" : slug.toUpperCase()}</span>${esc(variant.short)}</a>`).join("");
  return `<aside class="concept-switcher" aria-label="Designvarianten"><div class="shell"><p>Konzeptansicht</p><nav>${links}</nav></div></aside>`;
}

function header() {
  return `<header class="site-header">
    <div class="shell header-inner">
      <a class="wordmark" href="#top" aria-label="Goldschmiede Kistler – zum Seitenanfang"><span aria-hidden="true"></span><b>kistler</b><small>goldschmiede</small></a>
      <button class="menu-button" type="button" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span><span class="visually-hidden">Menü öffnen</span></button>
      <nav class="site-nav" id="site-nav" aria-label="Hauptnavigation">
        <a href="#trauringe">Trauringe</a>
        <a href="#verlobungsringe">Verlobungsringe</a>
        <a href="#arabella">Arabella</a>
        <a href="#schmuck">Schmuck</a>
        <a href="#service">Service</a>
        <a href="#atelier">Handwerk</a>
      </nav>
      <button class="button button-small button-primary header-cta" type="button" data-open-booking>Termin</button>
    </div>
  </header>`;
}

function bookingDialog() {
  return `<dialog class="booking-dialog" id="booking-dialog" aria-labelledby="booking-title">
    <div class="dialog-shell">
      <header class="dialog-header">
        <div><p class="eyebrow">Termin-Prototyp</p><h2 id="booking-title">Beratung im Atelier</h2></div>
        <button class="dialog-close" type="button" data-close-booking aria-label="Terminbuchung schliessen">×</button>
      </header>
      <p class="prototype-note"><strong>Demo:</strong> Noch keine Verbindung zu einem echten Kalender. Es werden keine Daten versendet.</p>
      <ol class="steps" aria-label="Buchungsschritte"><li class="is-active">1 <span>Beratung</span></li><li>2 <span>Zeit</span></li><li>3 <span>Kontakt</span></li><li>4 <span>Prüfen</span></li></ol>
      <form id="booking-form" novalidate>
        <section class="booking-step is-active" data-step="1" aria-labelledby="booking-step-1">
          <h3 id="booking-step-1" tabindex="-1">Worum geht es?</h3>
          <p class="step-intro">Die gewählte Beratung bestimmt, wie viel Zeit später im Kalender reserviert wird.</p>
          <div class="appointment-types">
            <label><input type="radio" name="appointment" value="Kennenlernen|30" required><span><strong>Kennenlernen & Schätzung</strong><small>Idee, Altgold oder Schmuckstück einordnen</small><b>30 Min.</b></span></label>
            <label><input type="radio" name="appointment" value="Reparatur & Service|45"><span><strong>Reparatur & Service</strong><small>Zustand prüfen und Vorgehen besprechen</small><b>45 Min.</b></span></label>
            <label><input type="radio" name="appointment" value="Umarbeitung|60"><span><strong>Neues aus Altem</strong><small>Erinnerungsstücke gemeinsam neu denken</small><b>60 Min.</b></span></label>
            <label><input type="radio" name="appointment" value="Trau- & Verlobungsringe|90"><span><strong>Trau- & Verlobungsringe</strong><small>Material, Form, Geheimnis und Anprobe</small><b>90 Min.</b></span></label>
          </div>
        </section>
        <section class="booking-step" data-step="2" aria-labelledby="booking-step-2" hidden>
          <h3 id="booking-step-2" tabindex="-1">Wann passt es?</h3>
          <p class="step-intro">Im finalen System erscheinen hier nur tatsächlich verfügbare Zeiten.</p>
          <div class="field-grid"><label><span>Datum</span><input type="date" name="date" required></label><label><span>Uhrzeit</span><select name="time" required><option value="">Bitte wählen</option><option>09:00</option><option>10:45</option><option>14:00</option><option>15:15</option><option>16:45</option></select></label></div>
          <div class="availability-note"><span aria-hidden="true">●</span><p><strong>Konfliktprüfung vorgesehen</strong><br>Belegte Termine würden automatisch erkannt und mit passenden Alternativen beantwortet.</p></div>
        </section>
        <section class="booking-step" data-step="3" aria-labelledby="booking-step-3" hidden>
          <h3 id="booking-step-3" tabindex="-1">Wie erreichen wir Sie?</h3>
          <div class="field-grid"><label><span>Vor- und Nachname</span><input type="text" name="name" autocomplete="name" required></label><label><span>E-Mail</span><input type="email" name="email" autocomplete="email" required></label><label><span>Telefon <small>(optional)</small></span><input type="tel" name="phone" autocomplete="tel"></label><label class="field-wide"><span>Worum geht es? <small>(optional)</small></span><textarea name="message" rows="4"></textarea></label></div>
        </section>
        <section class="booking-step" data-step="4" aria-labelledby="booking-step-4" hidden>
          <h3 id="booking-step-4" tabindex="-1">Alles richtig?</h3><dl class="booking-summary" aria-live="polite"></dl><label class="privacy-check"><input type="checkbox" name="privacy" required><span>Ich stimme der Verarbeitung meiner Angaben für diese Terminanfrage zu.</span></label>
        </section>
        <section class="booking-success" hidden aria-live="polite"><span class="success-mark" aria-hidden="true">✓</span><h3 tabindex="-1">Die Demo-Anfrage ist bereit.</h3><p>In der finalen Umsetzung würde der Termin jetzt reserviert und per E-Mail bestätigt.</p></section>
        <p class="form-error" role="alert" hidden>Bitte ergänzen Sie die markierten Angaben.</p>
        <footer class="dialog-actions"><button class="button button-secondary" type="button" data-booking-back hidden>Zurück</button><button class="button button-primary" type="button" data-booking-next>Weiter</button></footer>
      </form>
    </div>
  </dialog>`;
}

function renderPage(variant, key) {
  return `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="description" content="${esc(variant.label)} – modernes Website-Konzept für die Goldschmiede Kistler in Wetzikon mit Trauringen, Verlobungsringen, Schmuck und Atelier-Service.">
  <meta name="theme-color" content="${key === "b" ? "#f5f2ed" : "#11100f"}">
  <title>${esc(variant.label)} | Goldschmiede Kistler</title>
  <link rel="stylesheet" href="../styles/site.css?v=20260816-hero-fit">
</head>
<body class="${variant.className}">
  <a class="skip-link" href="#main">Zum Inhalt springen</a>
  ${switcher(key)}
  ${header()}
  <main id="main">
    <section class="hero" id="top">
      <div class="shell hero-layout">
        <div class="hero-copy reveal">
          <p class="eyebrow">${esc(variant.eyebrow)}</p>
          <h1>${esc(variant.title)}</h1>
          <p class="hero-lead">${esc(variant.intro)}</p>
          <div class="hero-actions"><button class="button button-primary" type="button" data-open-booking>Beratung vereinbaren</button><a class="button button-secondary" href="#kollektionen">Kollektionen entdecken</a></div>
          <p class="tone">${esc(variant.tone)}</p>
        </div>
        <figure class="hero-media reveal">
          <div class="media-frame"><img src="../assets/kistler/hero-atelier.jpg" alt="Beratungstisch im dunklen Atelier der Goldschmiede Kistler in Wetzikon" width="1700" height="1043" fetchpriority="high" decoding="async"></div>
          <figcaption><span>01</span> Beratung und Fertigung in Wetzikon</figcaption>
        </figure>
      </div>
      <div class="shell hero-proof" aria-label="Kernwerte"><p><b>Im eigenen Atelier</b><span>Entwurf und Fertigung vor Ort</span></p><p><b>Persönlich begleitet</b><span>Vom ersten Gespräch bis zur Übergabe</span></p><p><b>Echte Materialien</b><span>Edelmetalle und ausgewählte Steine</span></p></div>
    </section>

    <section class="intro section shell reveal">
      <p class="section-index">02 / Echte Werte</p>
      <div><h2>Schmuck beginnt nicht im Schaufenster, sondern mit einer Geschichte.</h2><p>Seit Jahrzehnten entstehen bei Kistler in Wetzikon Ringe und Schmuckstücke mit eigener Handschrift. Das Redesign macht diese Vielfalt sichtbar und führt klar von der Inspiration zur persönlichen Beratung.</p></div>
    </section>

    <section class="section shell" id="kollektionen">
      <header class="section-heading reveal"><div><p class="eyebrow">Aus dem Atelier</p><h2>Drei Welten. Unverkennbar Kistler.</h2></div><p>Eigenständige Kollektionen und individuelle Einzelstücke zeigen, wie unterschiedlich persönliche Werte aussehen können.</p></header>
      <div class="product-grid">${productCards.map(([kicker, title, meta, src, alt], index) => `<article class="product-card reveal"><a href="#${index === 0 ? "trauringe" : index === 1 ? "verlobungsringe" : "arabella"}" aria-label="${esc(title)} entdecken"><div class="product-image">${image(src, alt)}</div><div class="product-copy"><p>${esc(kicker)}</p><h3>${esc(title)}</h3><span>${esc(meta)}</span><b>Entdecken <i aria-hidden="true">↗</i></b></div></a></article>`).join("")}</div>
    </section>

    <section class="story-section dark-section" id="trauringe">
      <div class="shell story-layout">
        <div class="story-copy reveal"><p class="eyebrow">Märchentrauringe</p><h2>Ringe mit einem Geheimnis.</h2><p>Die Namen zweier Menschen werden zu einer verborgenen Inschrift in der Ringoberfläche. So entsteht ein persönlicher «Zauberspruch», den nur das Paar kennt.</p><ul class="story-points"><li>Individuelle Materialkombinationen</li><li>Persönliche Namensinschrift</li><li>Anprobe und Gestaltung im Atelier</li></ul><button class="button button-primary" type="button" data-open-booking data-appointment="Trau- & Verlobungsringe|90">Trauring-Beratung · 90 Min.</button></div>
        <div class="ring-gallery reveal"><figure class="gallery-main">${image("trauringe-prinzessinnen.jpg", "Märchentrauringe Drei Prinzessinnen aus mehreren Goldtönen")}</figure><figure>${image("trauringe-kleiner-prinz.jpg", "Trauringe Kleiner Prinz aus Platin und Rotgold")}</figure><figure>${image("trauringe-1001-nacht.jpg", "Trauringe 1001 Nacht aus Champagnergold mit Brillanten")}</figure></div>
      </div>
    </section>

    <section class="section shell split-feature" id="verlobungsringe">
      <figure class="split-media reveal">${image("verlobungsring-rosegold.jpg", "Solitaire-Verlobungsring aus Roségold mit Brillant")}</figure>
      <div class="split-copy reveal"><p class="eyebrow">Verlobungsringe</p><h2>Ein Stein. Ein Versprechen. Viele Möglichkeiten.</h2><p>Der Solitaire ist ein Klassiker – doch Material, Form, Farbe und Herkunft des Diamanten werden individuell gewählt. Im Atelier lassen sich Varianten direkt vergleichen.</p><dl><div><dt>Material</dt><dd>Platin, Weiss-, Rot- oder Roségold</dd></div><div><dt>Steine</dt><dd>Weisse und farbige Diamanten</dd></div><div><dt>Gestaltung</dt><dd>Einzelanfertigung nach Wunsch</dd></div></dl><button class="text-link" type="button" data-open-booking data-appointment="Trau- & Verlobungsringe|90">Verlobungsring besprechen <span aria-hidden="true">→</span></button></div>
    </section>

    <section class="arabella-section" id="arabella">
      <div class="shell arabella-layout">
        <div class="arabella-copy reveal"><p class="eyebrow">Kistler-Innovation</p><h2>Arabella – Dreh für Dreh zauberhaft.</h2><p>Mit einer Bewegung verändert der Ring sein Aussehen: einmal zurückhaltend, einmal funkelnd. Die Technik im Inneren bleibt ein gut gehütetes Geheimnis der Goldschmiede Kistler.</p><a class="button button-secondary" href="#kontakt">Arabella im Atelier erleben</a></div>
        <figure class="arabella-media reveal">${image("arabella.jpg", "Detailaufnahme eines wandelbaren Arabella-Zauberrings")}</figure>
      </div>
    </section>

    <section class="section shell" id="schmuck">
      <header class="section-heading reveal"><div><p class="eyebrow">Schmuck</p><h2>Material, Form und Charakter.</h2></div><p>Die bestehende Vielfalt bleibt erhalten – neu geordnet, besser vergleichbar und mit Raum für jedes Stück.</p></header>
      <div class="jewellery-grid">${jewelleryCards.map(([title, copy, src, alt], index) => `<article class="jewellery-card jewellery-${index + 1} reveal"><div class="jewellery-image">${image(src, alt)}</div><div><p>0${index + 1}</p><h3>${esc(title)}</h3><span>${esc(copy)}</span></div></article>`).join("")}</div>
    </section>

    <section class="service-section" id="service">
      <div class="shell">
        <header class="section-heading reveal"><div><p class="eyebrow">Service im Atelier</p><h2>Wir kümmern uns um Ihren Schmuck.</h2></div><p>Bestehende Stücke verdienen dieselbe Sorgfalt wie neue. Jeder Termin reserviert automatisch die passende Beratungszeit.</p></header>
        <div class="service-grid">${services.map(([title, copy, src, alt, appointment, duration], index) => `<article class="service-card reveal"><div class="service-image">${image(src, alt)}</div><div class="service-copy"><span>0${index + 1}</span><h3>${esc(title)}</h3><p>${esc(copy)}</p><button class="text-link" type="button" data-open-booking data-appointment="${esc(appointment)}">Termin · ${esc(duration)} <i aria-hidden="true">→</i></button></div></article>`).join("")}</div>
      </div>
    </section>

    <section class="section shell craft-section" id="atelier">
      <div class="craft-copy reveal"><p class="eyebrow">Das Handwerk</p><h2>Wissen, Erfahrung und eine ruhige Hand.</h2><p>Im eigenen Atelier werden Entwürfe entwickelt, Edelmetalle bearbeitet, Steine gefasst und vorhandene Schmuckstücke neu gedacht. Die Nähe zur Werkstatt macht den Prozess nachvollziehbar.</p><div class="craft-facts"><p><b>Wetzikon</b><span>Beratung und Fertigung vor Ort</span></p><p><b>Persönlich</b><span>Direkter Austausch mit dem Goldschmied</span></p><p><b>Nachhaltig gedacht</b><span>Ökogold und Weiterverwendung vorhandener Werte</span></p></div></div>
      <div class="craft-images reveal"><figure>${image("portrait.jpg", "Portrait aus der Goldschmiede Kistler")}</figure><figure>${image("atelier.jpg", "Werkbank im Atelier der Goldschmiede Kistler")}</figure></div>
    </section>

    <section class="knowledge-band">
      <div class="shell knowledge-layout"><figure class="reveal">${image("diamanten.jpg", "Lose Diamanten und Brillanten auf dunklem Hintergrund")}</figure><div class="reveal"><p class="eyebrow">Handwerk & Wissen</p><h2>Diamanten verstehen, bevor man entscheidet.</h2><p>Herkunft, Schliff, Farbe, Reinheit und Gewicht beeinflussen Wirkung und Wert. Die Beratung macht diese Unterschiede sichtbar und verständlich.</p><a href="#kontakt" class="text-link">Mehr über die Beratung <span aria-hidden="true">→</span></a></div></div>
    </section>

    <section class="booking-cta">
      <div class="shell booking-cta-layout"><div class="reveal"><p class="eyebrow">Termin im Atelier</p><h2>Zeit für Ihre Idee.</h2><p>Wählen Sie die passende Beratung. Im finalen System werden nur freie Zeiten angeboten und Konflikte automatisch mit Alternativen beantwortet.</p></div><div class="duration-list reveal"><button type="button" data-open-booking data-appointment="Kennenlernen|30"><span>Kennenlernen & Schätzung</span><b>30 Min.</b></button><button type="button" data-open-booking data-appointment="Reparatur & Service|45"><span>Reparatur & Service</span><b>45 Min.</b></button><button type="button" data-open-booking data-appointment="Umarbeitung|60"><span>Neues aus Altem</span><b>60 Min.</b></button><button type="button" data-open-booking data-appointment="Trau- & Verlobungsringe|90"><span>Trau- & Verlobungsringe</span><b>90 Min.</b></button></div></div>
    </section>

    <section class="section shell contact-section" id="kontakt">
      <div class="contact-intro reveal"><p class="eyebrow">Besuchen Sie uns</p><h2>Goldschmiede Kistler in Wetzikon.</h2><p>Für eine ausführliche Beratung empfehlen wir einen Termin. Für Reparaturen und kurze Fragen ist auch ein spontaner Besuch möglich.</p><button class="button button-primary" type="button" data-open-booking>Termin auswählen</button></div>
      <div class="contact-details reveal"><div><p class="contact-label">Adresse</p><address>Goldschmiede Kistler<br>Bahnhofstrasse 148<br>8620 Wetzikon</address></div><div><p class="contact-label">Kontakt</p><p><a href="tel:+41449301010">+41 44 930 10 10</a><br><a href="mailto:info@goldschmiedekistler.ch">info@goldschmiedekistler.ch</a></p></div><div><p class="contact-label">Öffnungszeiten</p><p>Dienstag–Freitag<br>09.00–12.00 & 14.00–18.30<br><br>Samstag<br>09.00–16.00<br><br>Sonntag & Montag geschlossen</p></div></div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="shell footer-grid"><div><a class="wordmark footer-wordmark" href="#top"><span aria-hidden="true"></span><b>kistler</b><small>goldschmiede</small></a><p>Echte Werte aus Wetzikon.</p></div><nav aria-label="Kollektionen"><b>Kollektionen</b><a href="#trauringe">Trauringe</a><a href="#verlobungsringe">Verlobungsringe</a><a href="#arabella">Arabella</a><a href="#schmuck">Schmuck</a></nav><nav aria-label="Atelier"><b>Atelier</b><a href="#service">Service</a><a href="#atelier">Handwerk</a><a href="#kontakt">Kontakt</a></nav><nav aria-label="Rechtliches"><b>Information</b><a href="https://goldschmiedekistler.ch/impressum">Impressum</a><a href="https://goldschmiedekistler.ch/datenschutzerklaerung">Datenschutz</a><a href="#accessibility-note">Barrierefreiheit</a></nav></div>
    <div class="shell footer-bottom"><p id="accessibility-note">Konzept mit semantischer Struktur, Tastaturbedienung, sichtbaren Fokuszuständen und reduzierbarer Bewegung.</p><p>${esc(variant.label)} · Redesign-Prototyp 2026</p></div>
  </footer>
  ${bookingDialog()}
  <script src="../scripts/site.js"></script>
</body>
</html>`;
}

for (const [key, variant] of Object.entries(variants)) {
  const directory = path.join(root, key);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "index.html"), renderPage(variant, key), "utf8");
}

console.log("Generated complete redesign pages: a, b, mix");
