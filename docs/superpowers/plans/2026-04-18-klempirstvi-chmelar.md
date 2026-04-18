# Klempířství Chmelař Bohuslav — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static one-page website for a tinsmith company, modern minimalist style, green+copper palette, ready for Vercel deploy.

**Architecture:** Vanilla HTML/CSS/JS, multi-file. One `index.html` with all sections, `css/style.css` for all styles (mobile-first), `js/main.js` for interactions (scroll, menu, lightbox, form). No build step, no framework.

**Tech Stack:** HTML5, CSS3 (custom properties, grid, flexbox), vanilla JS (ES6+), Google Fonts (Raleway)

---

## File Structure

```
klempirstvi-chmelar/
├── index.html          — full page markup, all 8 sections
├── css/
│   └── style.css       — all styles, mobile-first, responsive
├── js/
│   └── main.js         — sticky header, hamburger, scroll animations, lightbox, form
├── img/                — placeholder images (generated via CSS gradients, no actual files needed)
├── robots.txt          — search engine config
├── sitemap.xml         — sitemap for SEO
└── vercel.json         — Vercel deployment config
```

---

### Task 1: Project scaffold and deploy config

**Files:**
- Create: `vercel.json`
- Create: `robots.txt`
- Create: `sitemap.xml`

- [ ] **Step 1: Create `vercel.json`**

```json
{
  "cleanUrls": true,
  "trailingSlash": false,
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" }
      ]
    }
  ]
}
```

- [ ] **Step 2: Create `robots.txt`**

```
User-agent: *
Allow: /
Sitemap: https://klempirstvi-chmelar.vercel.app/sitemap.xml
```

- [ ] **Step 3: Create `sitemap.xml`**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://klempirstvi-chmelar.vercel.app/</loc>
    <lastmod>2026-04-18</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
```

- [ ] **Step 4: Create directories**

```bash
mkdir -p css js img
```

- [ ] **Step 5: Commit**

```bash
git add vercel.json robots.txt sitemap.xml
git commit -m "chore: scaffold project with deploy config"
```

---

### Task 2: HTML structure — full page markup

**Files:**
- Create: `index.html`

- [ ] **Step 1: Create `index.html` with all 8 sections**

```html
<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Klempířství Chmelař Bohuslav — Tradiční řemeslo na Vysočině</title>
  <meta name="description" content="Klempířství Chmelař Bohuslav — profesionální klempířské práce na Vysočině. Okapy, oplechování, střešní krytiny, rekonstrukce střech.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>

  <!-- HEADER -->
  <header class="header" id="header">
    <div class="container header-inner">
      <a href="#hero" class="logo">Klempířství <span>Chmelař</span></a>
      <nav class="nav" id="nav">
        <a href="#about">O nás</a>
        <a href="#services">Služby</a>
        <a href="#portfolio">Reference</a>
        <a href="#inquiry">Poptávka</a>
        <a href="#contact">Kontakt</a>
      </nav>
      <button class="nav-toggle" id="nav-toggle" aria-label="Menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>

  <main>

    <!-- HERO -->
    <section id="hero" class="hero">
      <div class="container hero-inner">
        <div class="hero-text">
          <span class="eyebrow">Klempířské práce na Vysočině</span>
          <h1>Klempířství Chmelař Bohuslav</h1>
          <p>Tradiční řemeslo, moderní přístup. Zajišťujeme kompletní klempířské práce pro rodinné domy, bytové domy i komerční objekty v celém kraji Vysočina.</p>
          <div class="hero-ctas">
            <a href="#inquiry" class="btn btn-primary">Nezávazná poptávka</a>
            <a href="#services" class="btn btn-outline">Naše služby</a>
          </div>
        </div>
        <div class="hero-image">
          <div class="hero-placeholder"></div>
        </div>
      </div>
    </section>

    <!-- O NÁS -->
    <section id="about" class="section about">
      <div class="container">
        <div class="about-grid">
          <div class="about-image">
            <div class="image-placeholder"></div>
          </div>
          <div class="about-text">
            <span class="eyebrow">O nás</span>
            <h2>Řemeslo, kterému rozumíme</h2>
            <p>Jsme rodinná firma s dlouholetou tradicí v oboru klempířství. Specializujeme se na kompletní klempířské práce — od montáže okapových systémů přes oplechování až po celkové rekonstrukce střech.</p>
            <p>Klademe důraz na kvalitu zpracování, spolehlivost a individuální přístup ke každému zákazníkovi. Pracujeme s ověřenými materiály předních výrobců.</p>
          </div>
        </div>
        <div class="stats">
          <div class="stat">
            <div class="stat-number">15+</div>
            <div class="stat-label">let zkušeností</div>
          </div>
          <div class="stat">
            <div class="stat-number">500+</div>
            <div class="stat-label">dokončených projektů</div>
          </div>
          <div class="stat">
            <div class="stat-number">Vysočina</div>
            <div class="stat-label">a okolí</div>
          </div>
        </div>
      </div>
    </section>

    <!-- SLUŽBY -->
    <section id="services" class="section services">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Co nabízíme</span>
          <h2>Naše služby</h2>
        </div>
        <div class="services-grid">
          <div class="service-card fade-in-el">
            <div class="service-icon">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 36 L6 20 L24 8 L42 20 L42 36"/><path d="M6 36 L42 36"/><path d="M2 38 L46 38"/><path d="M10 36 L10 24"/><path d="M38 36 L38 24"/></svg>
            </div>
            <h3>Okapové systémy</h3>
            <p>Montáž a výměna okapových žlabů a svodů. Měděné, pozinkované i lakované systémy.</p>
          </div>
          <div class="service-card fade-in-el">
            <div class="service-icon">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="16" width="32" height="24" rx="2"/><path d="M4 40 L44 40"/><path d="M16 16 L16 12 L32 12 L32 16"/><path d="M20 28 L28 28"/></svg>
            </div>
            <h3>Oplechování</h3>
            <p>Oplechování parapetů, říms, atik, komínů a dalších stavebních prvků.</p>
          </div>
          <div class="service-card fade-in-el">
            <div class="service-icon">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 40 L24 8 L44 40 Z"/><path d="M12 32 L36 32"/><path d="M16 26 L32 26"/></svg>
            </div>
            <h3>Střešní krytiny</h3>
            <p>Pokládka a opravy plechových střešních krytin. Falcované i trapézové plechy.</p>
          </div>
          <div class="service-card fade-in-el">
            <div class="service-icon">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M24 4 L24 44"/><path d="M12 16 L24 4 L36 16"/><path d="M8 44 L40 44"/><path d="M14 28 L34 28"/><path d="M10 36 L38 36"/></svg>
            </div>
            <h3>Klempířské prvky</h3>
            <p>Výroba a montáž lemování, okapnic, závětrných lišt a dalších klempířských detailů.</p>
          </div>
          <div class="service-card fade-in-el">
            <div class="service-icon">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 8 L28 8 L32 16 L24 44 L16 16 Z"/><circle cx="24" cy="20" r="3"/><path d="M8 12 L14 16"/><path d="M40 12 L34 16"/></svg>
            </div>
            <h3>Opravy a údržba</h3>
            <p>Opravy netěsností, výměna poškozených prvků, preventivní údržba střech a okapů.</p>
          </div>
          <div class="service-card fade-in-el">
            <div class="service-icon">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 40 L24 8 L44 40"/><path d="M4 40 L44 40"/><path d="M12 40 L12 32 L20 32 L20 40"/><path d="M28 40 L28 34 L36 34 L36 40"/><path d="M24 8 L24 4"/><path d="M20 12 L28 12"/></svg>
            </div>
            <h3>Rekonstrukce střech</h3>
            <p>Kompletní rekonstrukce střešních plášťů včetně zateplení a hydroizolace.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- REFERENCE -->
    <section id="portfolio" class="section portfolio">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Naše práce</span>
          <h2>Reference</h2>
        </div>
        <div class="portfolio-grid">
          <div class="portfolio-item fade-in-el" data-title="Rodinný dům — Jihlava" data-desc="Kompletní výměna okapového systému">
            <div class="image-placeholder"></div>
            <div class="portfolio-overlay">
              <h3>Rodinný dům — Jihlava</h3>
              <p>Kompletní výměna okapového systému</p>
            </div>
          </div>
          <div class="portfolio-item fade-in-el" data-title="Bytový dům — Havlíčkův Brod" data-desc="Oplechování atiky a parapetů">
            <div class="image-placeholder"></div>
            <div class="portfolio-overlay">
              <h3>Bytový dům — Havlíčkův Brod</h3>
              <p>Oplechování atiky a parapetů</p>
            </div>
          </div>
          <div class="portfolio-item fade-in-el" data-title="Rekonstrukce střechy — Pelhřimov" data-desc="Falcovaná plechová krytina">
            <div class="image-placeholder"></div>
            <div class="portfolio-overlay">
              <h3>Rekonstrukce střechy — Pelhřimov</h3>
              <p>Falcovaná plechová krytina</p>
            </div>
          </div>
          <div class="portfolio-item fade-in-el" data-title="Komerční objekt — Třebíč" data-desc="Střešní krytina a odvodnění">
            <div class="image-placeholder"></div>
            <div class="portfolio-overlay">
              <h3>Komerční objekt — Třebíč</h3>
              <p>Střešní krytina a odvodnění</p>
            </div>
          </div>
          <div class="portfolio-item fade-in-el" data-title="Chalupa — Žďár nad Sázavou" data-desc="Měděné okapy a svody">
            <div class="image-placeholder"></div>
            <div class="portfolio-overlay">
              <h3>Chalupa — Žďár nad Sázavou</h3>
              <p>Měděné okapy a svody</p>
            </div>
          </div>
          <div class="portfolio-item fade-in-el" data-title="Novostavba — Velké Meziříčí" data-desc="Kompletní klempířské práce">
            <div class="image-placeholder"></div>
            <div class="portfolio-overlay">
              <h3>Novostavba — Velké Meziříčí</h3>
              <p>Kompletní klempířské práce</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- POPTÁVKA -->
    <section id="inquiry" class="section inquiry">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Máte zájem?</span>
          <h2>Nezávazná poptávka</h2>
          <p class="section-desc">Popište nám váš projekt a my se vám ozveme s nezávaznou nabídkou.</p>
        </div>
        <form class="inquiry-form" id="inquiry-form" novalidate>
          <div class="form-row">
            <div class="form-group">
              <label for="name">Jméno a příjmení *</label>
              <input type="text" id="name" name="name" required placeholder="Jan Novák">
            </div>
            <div class="form-group">
              <label for="email">Email *</label>
              <input type="email" id="email" name="email" required placeholder="jan@email.cz">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="phone">Telefon</label>
              <input type="tel" id="phone" name="phone" placeholder="+420 123 456 789">
            </div>
            <div class="form-group">
              <label for="service">Typ služby</label>
              <select id="service" name="service">
                <option value="">Vyberte službu...</option>
                <option value="okapy">Okapové systémy</option>
                <option value="oplechovani">Oplechování</option>
                <option value="krytiny">Střešní krytiny</option>
                <option value="prvky">Klempířské prvky</option>
                <option value="opravy">Opravy a údržba</option>
                <option value="rekonstrukce">Rekonstrukce střech</option>
                <option value="jine">Jiné</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="message">Zpráva *</label>
            <textarea id="message" name="message" rows="5" required placeholder="Popište váš projekt nebo požadavek..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary">Odeslat poptávku</button>
          <div class="form-success" id="form-success" hidden>
            <p>Děkujeme za vaši poptávku! Ozveme se vám co nejdříve.</p>
          </div>
        </form>
      </div>
    </section>

    <!-- KONTAKT -->
    <section id="contact" class="section contact">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-info">
            <span class="eyebrow" style="color:var(--copper)">Kontakt</span>
            <h2>Spojte se s námi</h2>
            <div class="contact-item">
              <strong>Adresa</strong>
              <p>Klempířství Chmelař Bohuslav<br>Ulice 123<br>580 01 Havlíčkův Brod</p>
            </div>
            <div class="contact-item">
              <strong>Telefon</strong>
              <p><a href="tel:+420123456789">+420 123 456 789</a></p>
            </div>
            <div class="contact-item">
              <strong>Email</strong>
              <p><a href="mailto:info@klempirstvi-chmelar.cz">info@klempirstvi-chmelar.cz</a></p>
            </div>
            <div class="contact-item">
              <strong>Pracovní doba</strong>
              <p>Po — Pá: 7:00 — 16:00<br>So — Ne: po domluvě</p>
            </div>
          </div>
          <div class="contact-map">
            <div class="map-placeholder">
              <p>Google Maps<br><small>Vložte embed kód mapy</small></p>
            </div>
          </div>
        </div>
      </div>
    </section>

  </main>

  <!-- FOOTER -->
  <footer class="footer">
    <div class="container footer-inner">
      <p>&copy; 2026 Klempířství Chmelař Bohuslav. Všechna práva vyhrazena.</p>
      <div class="footer-contact">
        <a href="tel:+420123456789">+420 123 456 789</a>
        <a href="mailto:info@klempirstvi-chmelar.cz">info@klempirstvi-chmelar.cz</a>
      </div>
      <a href="#hero" class="scroll-top" aria-label="Nahoru">↑</a>
    </div>
  </footer>

  <!-- LIGHTBOX -->
  <div class="lightbox" id="lightbox" hidden>
    <button class="lightbox-close" id="lightbox-close" aria-label="Zavřít">&times;</button>
    <div class="lightbox-content">
      <div class="lightbox-image" id="lightbox-image"></div>
      <div class="lightbox-caption" id="lightbox-caption"></div>
    </div>
  </div>

  <script src="js/main.js"></script>
</body>
</html>
```

- [ ] **Step 2: Verify file opens in browser (blank page, no errors in console)**

```bash
start "" "index.html"
```

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add full HTML structure with all 8 sections"
```

---

### Task 3: CSS — base styles, variables, typography, layout

**Files:**
- Create: `css/style.css`

- [ ] **Step 1: Create `css/style.css` with reset, variables, typography, and all section styles**

```css
/* ==================== RESET & VARIABLES ==================== */
*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

:root {
  --green-dark: #1e3a2f;
  --green: #2d6a4f;
  --copper: #c8a96e;
  --copper-dark: #a8894e;
  --cream: #f4f1eb;
  --white: #ffffff;
  --text: #3d3d3d;
  --text-light: #6b7280;
  --footer-bg: #1a2a23;
  --header-h: 72px;
}

html { scroll-behavior: smooth; scroll-padding-top: var(--header-h); }

body {
  font-family: 'Raleway', system-ui, sans-serif;
  font-weight: 400;
  color: var(--text);
  background: var(--white);
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
}

img { max-width: 100%; display: block; }
a { color: inherit; text-decoration: none; }
ul { list-style: none; }

.container { width: 100%; max-width: 1120px; margin: 0 auto; padding: 0 20px; }

/* ==================== TYPOGRAPHY ==================== */
h1 { font-size: clamp(2rem, 5vw, 3.2rem); font-weight: 700; line-height: 1.2; }
h2 { font-size: clamp(1.6rem, 4vw, 2.4rem); font-weight: 700; line-height: 1.3; }
h3 { font-size: 1.15rem; font-weight: 600; line-height: 1.4; }

.eyebrow {
  display: inline-block;
  font-size: .8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--copper);
  margin-bottom: 8px;
}

.section { padding: 100px 0; }
.section-header { text-align: center; margin-bottom: 60px; }
.section-desc { color: var(--text-light); margin-top: 12px; max-width: 500px; margin-left: auto; margin-right: auto; }

/* ==================== BUTTONS ==================== */
.btn {
  display: inline-block;
  padding: 14px 32px;
  border-radius: 6px;
  font-family: inherit;
  font-size: .95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all .25s ease;
  border: 2px solid transparent;
  text-align: center;
}

.btn-primary {
  background: var(--copper);
  color: var(--white);
  border-color: var(--copper);
}
.btn-primary:hover {
  background: var(--copper-dark);
  border-color: var(--copper-dark);
}

.btn-outline {
  background: transparent;
  color: var(--green-dark);
  border-color: var(--green-dark);
}
.btn-outline:hover {
  background: var(--green-dark);
  color: var(--white);
}

/* ==================== HEADER ==================== */
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--header-h);
  z-index: 1000;
  transition: background .3s, box-shadow .3s;
}

.header.scrolled {
  background: rgba(255,255,255,.97);
  box-shadow: 0 1px 20px rgba(0,0,0,.08);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

.logo {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--green-dark);
  letter-spacing: .5px;
}
.logo span { color: var(--copper); }

.nav { display: flex; gap: 28px; }
.nav a {
  font-size: .9rem;
  font-weight: 500;
  color: var(--text);
  transition: color .2s;
  position: relative;
}
.nav a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--copper);
  transition: width .25s;
}
.nav a:hover { color: var(--green); }
.nav a:hover::after { width: 100%; }

.nav-toggle {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  width: 28px;
  height: 20px;
  position: relative;
  z-index: 1001;
}
.nav-toggle span {
  display: block;
  width: 100%;
  height: 2px;
  background: var(--text);
  position: absolute;
  left: 0;
  transition: all .3s;
}
.nav-toggle span:nth-child(1) { top: 0; }
.nav-toggle span:nth-child(2) { top: 9px; }
.nav-toggle span:nth-child(3) { top: 18px; }

.nav-toggle.active span:nth-child(1) { top: 9px; transform: rotate(45deg); }
.nav-toggle.active span:nth-child(2) { opacity: 0; }
.nav-toggle.active span:nth-child(3) { top: 9px; transform: rotate(-45deg); }

/* ==================== HERO ==================== */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: var(--header-h);
  background: var(--cream);
}

.hero-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.hero-text p {
  color: var(--text-light);
  margin: 20px 0 32px;
  max-width: 480px;
  font-size: 1.05rem;
}

.hero-ctas { display: flex; gap: 16px; flex-wrap: wrap; }

.hero-placeholder, .image-placeholder {
  width: 100%;
  aspect-ratio: 4/3;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--green-dark), var(--green));
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255,255,255,.3);
  font-size: .85rem;
}
.hero-placeholder { aspect-ratio: 1/1; }

/* ==================== O NÁS ==================== */
.about { background: var(--white); }

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  margin-bottom: 60px;
}

.about-text p { color: var(--text-light); margin-top: 16px; }

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  text-align: center;
}

.stat {
  padding: 32px 20px;
  background: var(--cream);
  border-radius: 12px;
}

.stat-number {
  font-size: 2rem;
  font-weight: 700;
  color: var(--green-dark);
}

.stat-label {
  font-size: .85rem;
  color: var(--text-light);
  margin-top: 4px;
}

/* ==================== SLUŽBY ==================== */
.services { background: var(--cream); }

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.service-card {
  background: var(--white);
  border-radius: 12px;
  padding: 36px 28px;
  transition: transform .25s, box-shadow .25s;
}
.service-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0,0,0,.08);
}

.service-icon {
  width: 48px;
  height: 48px;
  color: var(--copper);
  margin-bottom: 20px;
}
.service-icon svg { width: 100%; height: 100%; }

.service-card h3 { margin-bottom: 10px; }
.service-card p { font-size: .9rem; color: var(--text-light); }

/* ==================== REFERENCE ==================== */
.portfolio { background: var(--white); }

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.portfolio-item {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  aspect-ratio: 4/3;
}

.portfolio-item .image-placeholder {
  width: 100%;
  height: 100%;
  aspect-ratio: auto;
  border-radius: 0;
  transition: transform .4s;
}

.portfolio-item:hover .image-placeholder { transform: scale(1.05); }

.portfolio-overlay {
  position: absolute;
  inset: 0;
  background: rgba(30,58,47,.85);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity .3s;
  padding: 20px;
  text-align: center;
}
.portfolio-item:hover .portfolio-overlay { opacity: 1; }
.portfolio-overlay h3 { color: var(--white); margin-bottom: 8px; }
.portfolio-overlay p { color: var(--copper); font-size: .85rem; }

/* ==================== POPTÁVKA ==================== */
.inquiry { background: var(--cream); }

.inquiry-form {
  max-width: 680px;
  margin: 0 auto;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.form-group { display: flex; flex-direction: column; margin-bottom: 0; }
.form-group + .form-group:not(.form-row .form-group) { margin-top: 20px; }

.form-group label {
  font-size: .85rem;
  font-weight: 500;
  margin-bottom: 6px;
  color: var(--text);
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 12px 16px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-family: inherit;
  font-size: .95rem;
  color: var(--text);
  background: var(--white);
  transition: border-color .2s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--copper);
}

.form-group textarea { resize: vertical; }

.inquiry-form .btn { margin-top: 24px; width: 100%; }

.form-success {
  margin-top: 20px;
  padding: 16px;
  background: var(--green);
  color: var(--white);
  border-radius: 8px;
  text-align: center;
  font-weight: 500;
}

/* ==================== KONTAKT ==================== */
.contact {
  background: var(--green-dark);
  color: var(--white);
}

.contact h2 { color: var(--white); }

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: start;
}

.contact-item { margin-top: 24px; }
.contact-item strong {
  display: block;
  font-size: .8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--copper);
  margin-bottom: 4px;
}
.contact-item p { color: rgba(255,255,255,.85); }
.contact-item a { color: rgba(255,255,255,.85); transition: color .2s; }
.contact-item a:hover { color: var(--copper); }

.map-placeholder {
  width: 100%;
  aspect-ratio: 4/3;
  background: rgba(255,255,255,.1);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255,255,255,.3);
  text-align: center;
}

/* ==================== FOOTER ==================== */
.footer {
  background: var(--footer-bg);
  color: rgba(255,255,255,.6);
  padding: 24px 0;
  font-size: .85rem;
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
}

.footer-contact { display: flex; gap: 24px; }
.footer-contact a { color: rgba(255,255,255,.6); transition: color .2s; }
.footer-contact a:hover { color: var(--copper); }

.scroll-top {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255,255,255,.1);
  color: rgba(255,255,255,.6);
  font-size: 1.1rem;
  transition: all .2s;
}
.scroll-top:hover { background: var(--copper); color: var(--white); }

/* ==================== LIGHTBOX ==================== */
.lightbox {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.9);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.lightbox-close {
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  color: var(--white);
  font-size: 2rem;
  cursor: pointer;
}

.lightbox-content { text-align: center; max-width: 900px; }
.lightbox-image {
  width: 100%;
  aspect-ratio: 16/10;
  background: linear-gradient(135deg, var(--green-dark), var(--green));
  border-radius: 8px;
}
.lightbox-caption { color: rgba(255,255,255,.7); margin-top: 16px; font-size: .9rem; }

/* ==================== FADE-IN ANIMATION ==================== */
.fade-in-el {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity .6s ease, transform .6s ease;
}
.fade-in-el.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ==================== RESPONSIVE ==================== */
@media (max-width: 1024px) {
  .services-grid, .portfolio-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .nav {
    position: fixed;
    top: 0; right: -100%;
    width: 280px;
    height: 100vh;
    background: var(--white);
    flex-direction: column;
    padding: 100px 40px 40px;
    gap: 24px;
    box-shadow: -4px 0 30px rgba(0,0,0,.1);
    transition: right .35s ease;
  }
  .nav.open { right: 0; }
  .nav a { font-size: 1.1rem; }

  .nav-toggle { display: block; }

  .hero-inner,
  .about-grid,
  .contact-grid { grid-template-columns: 1fr; gap: 40px; }

  .hero { text-align: center; }
  .hero-text p { margin-left: auto; margin-right: auto; }
  .hero-ctas { justify-content: center; }
  .hero-image { order: -1; }

  .services-grid,
  .portfolio-grid { grid-template-columns: 1fr; }

  .stats { grid-template-columns: 1fr; }

  .form-row { grid-template-columns: 1fr; }

  .footer-inner { flex-direction: column; text-align: center; }
  .footer-contact { flex-direction: column; gap: 8px; }

  .section { padding: 60px 0; }
}
```

- [ ] **Step 2: Refresh browser, verify page renders with styles**

- [ ] **Step 3: Commit**

```bash
git add css/style.css
git commit -m "feat: add all CSS styles — layout, typography, responsive"
```

---

### Task 4: JavaScript — interactions

**Files:**
- Create: `js/main.js`

- [ ] **Step 1: Create `js/main.js` with all interactions**

```javascript
(function() {
  'use strict';

  // Sticky header
  const header = document.getElementById('header');
  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // Mobile menu
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');

  toggle.addEventListener('click', function() {
    const open = nav.classList.toggle('open');
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      nav.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Fade-in on scroll
  var fadeEls = document.querySelectorAll('.fade-in-el');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    fadeEls.forEach(function(el) { obs.observe(el); });
  } else {
    fadeEls.forEach(function(el) { el.classList.add('visible'); });
  }

  // Lightbox
  var lightbox = document.getElementById('lightbox');
  var lightboxImage = document.getElementById('lightbox-image');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.portfolio-item').forEach(function(item) {
    item.addEventListener('click', function() {
      var title = item.getAttribute('data-title') || '';
      var desc = item.getAttribute('data-desc') || '';
      var placeholder = item.querySelector('.image-placeholder');
      if (placeholder) {
        lightboxImage.style.background = getComputedStyle(placeholder).background;
      }
      lightboxCaption.textContent = title + (desc ? ' — ' + desc : '');
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  // Form handling
  var form = document.getElementById('inquiry-form');
  var success = document.getElementById('form-success');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    var valid = true;
    form.querySelectorAll('[required]').forEach(function(field) {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = '#ef4444';
      } else {
        field.style.borderColor = '';
      }
    });

    var emailField = form.querySelector('[type="email"]');
    if (emailField && emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
      valid = false;
      emailField.style.borderColor = '#ef4444';
    }

    if (!valid) return;

    form.style.display = 'none';
    success.hidden = false;
  });
})();
```

- [ ] **Step 2: Refresh browser, test all interactions: scroll header, mobile menu, lightbox, form**

- [ ] **Step 3: Commit**

```bash
git add js/main.js
git commit -m "feat: add JS interactions — header, menu, lightbox, form"
```

---

### Task 5: Final polish and verification

**Files:**
- Modify: `index.html` (if any issues found)
- Modify: `css/style.css` (if any issues found)

- [ ] **Step 1: Open in browser, test full flow**

Check each section renders, scroll is smooth, mobile hamburger works (use devtools responsive mode), lightbox opens/closes, form validates.

- [ ] **Step 2: Check console for errors**

No JS errors should appear.

- [ ] **Step 3: Final commit**

```bash
git add -A
git commit -m "chore: final polish and verification"
```
