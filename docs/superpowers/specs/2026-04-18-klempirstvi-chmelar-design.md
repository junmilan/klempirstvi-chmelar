# Klempířství Chmelař Bohuslav — Design Spec

## Overview

Statický prezentační web pro klempířskou firmu "Klempířství Chmelař Bohuslav" působící na Vysočině. One-page layout s moderním minimalistickým stylem. Připravený na Vercel deploy.

## Tech Stack

- HTML / CSS / JS (vanilla, žádný framework)
- Multi-file struktura: `index.html`, `css/style.css`, `js/main.js`, `img/`
- Google Fonts (Raleway nebo Inter)
- Responsivní (mobile-first)
- Vercel-ready (`vercel.json`, `robots.txt`, `sitemap.xml`)

## Barevná paleta

| Role | Barva | Hex |
|------|-------|-----|
| Primární | Tmavě zelená | `#1e3a2f` |
| Sekundární | Zelená | `#2d6a4f` |
| Akcent | Měděná | `#c8a96e` |
| Pozadí hlavní | Krémově bílá | `#f4f1eb` |
| Pozadí alt sekce | Bílá | `#ffffff` |
| Text | Tmavě šedá | `#3d3d3d` |
| Text sekundární | Šedá | `#6b7280` |

## Typografie

- Nadpisy: Raleway (600, 700)
- Tělo: Raleway (300, 400)
- Fallback: system-ui, sans-serif

## Struktura stránky

### 1. Header (sticky)

- Logo (text nebo obrázek) vlevo
- Navigace: O nás, Služby, Reference, Poptávka, Kontakt
- Hamburger menu na mobilu (< 768px)
- Pozadí transparentní → bílé po scrollu

### 2. Hero sekce

- Fullscreen výška (100vh)
- Velký nadpis: "Klempířství Chmelař Bohuslav"
- Podtitulek: "Tradiční řemeslo na Vysočině"
- CTA tlačítko: "Nezávazná poptávka" (scroll k formuláři)
- Sekundární CTA: "Naše služby" (scroll)
- Placeholder pro hero fotografii (pozadí nebo vedle textu)

### 3. O nás

- Krátký odstavec o firmě (placeholder text, zákazník doplní)
- Placeholder pro fotku majitele/týmu
- Čísla v řadě: "X+ let zkušeností", "X+ dokončených projektů", "Vysočina a okolí"
- Pozadí: bílé

### 4. Naše služby

- Grid 3 sloupce (2 řádky) na desktopu, 1 sloupec na mobilu
- 6 obecných klempířských služeb s ikonami (SVG inline):
  1. Okapové systémy
  2. Oplechování
  3. Střešní krytiny
  4. Klempířské prvky
  5. Opravy a údržba
  6. Rekonstrukce střech
- Každá karta: ikona + název + krátký popis
- Pozadí: krémová `#f4f1eb`

### 5. Reference / Galerie

- Grid 3 sloupce s placeholder obrázky
- Hover efekt (lehký zoom + overlay s popisem)
- Lightbox po kliknutí (CSS-only nebo minimální JS)
- 6 placeholder položek
- Pozadí: bílé

### 6. Poptávkový formulář

- Pole: Jméno, Email, Telefon, Typ služby (dropdown se službami z sekce 4), Zpráva (textarea)
- Frontend-only validace (required, email pattern)
- Tlačítko "Odeslat poptávku" (měděná barva)
- Po odeslání: alert nebo inline zpráva "Děkujeme za poptávku" (bez backendu — `action` prázdný, zákazník napojí)
- Pozadí: krémová `#f4f1eb`

### 7. Kontakt

- Dvousloupcový layout:
  - Vlevo: adresa (placeholder), telefon, email, otevírací doba
  - Vpravo: placeholder pro Google Maps embed
- Pozadí: tmavě zelená `#1e3a2f`, text bílý

### 8. Footer

- Copyright "© 2026 Klempířství Chmelař Bohuslav"
- Kontaktní info (telefon, email)
- Odkaz nahoru (scroll to top)
- Pozadí: `#1a2a23` (tmavší než kontakt)

## Interakce a efekty

- Smooth scroll navigace
- Header: transparentní → solid po scrollu (CSS transition)
- Fade-in animace sekcí při scrollu (IntersectionObserver)
- Hover efekty na kartách služeb a galerii
- Mobilní hamburger menu s slide-in animací

## Responsivní breakpointy

- Mobile: < 768px (1 sloupec, hamburger menu)
- Tablet: 768–1024px (2 sloupce grid)
- Desktop: > 1024px (3 sloupce grid, plný layout)

## Soubory

```
klempirstvi-chmelar/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── img/
│   └── (placeholder obrázky)
├── robots.txt
├── sitemap.xml
└── vercel.json
```

## Placeholder obsah

Veškerý text, obrázky a kontaktní údaje jsou placeholder — zákazník si je nahradí vlastním obsahem. Placeholder texty budou realistické (ne lorem ipsum), aby zákazník viděl jak stránka vypadá s obsahem.
