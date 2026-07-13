# د. وجدي هشام سليمان الطويل — Demo Site

| | |
|---|---|
| **Business** | د. وجدي هشام سليمان الطويل (Dr. Wajdi Hesham Suleiman Al Taweel) |
| **Category** | Dental clinic |
| **Pitch type** | `site` |
| **Locale** | `ar` — Arabic-first, full RTL |
| **Location** | مجمع البسمة الطبي (Al-Basma Medical Complex), Abu Feras Al Hamadani 23, Amman, Jordan |
| **Build date** | 2026-07-13 |
| **Demo URL** | https://aro-software.github.io/demo-dr-wajdi-hesham-suleiman-al-taweel/ |

## About this demo

A single-page, static demo site built as an outreach pitch for the clinic.
No backend, no build step, no frameworks, no trackers.

**Art direction — "Porcelain & Pine."** The clinic sits inside a building literally
named *مجمع البسمة* ("The Smile Complex"), so the smile became the page's signature:
a dental-arch curve that draws itself beneath the doctor's name on load, then recurs
as a section divider and in the logotype. Palette is porcelain and deep pine rather
than the usual clinical blue. Type pairs **Reem Kufi** (geometric kufic display —
echoes the stone-and-glass facade) with **IBM Plex Sans Arabic** (body).

Only one verified photo existed for this business — an exterior shot of the medical
complex — so there is deliberately **no gallery**. The photo is used exactly once, in
the "كيف تصل إلينا" section, where it does real work: it shows patients the building
(and its number, 23) they need to look for. The hero is built purely from typography,
colour and layout.

## Structure

```
index.html      markup
styles.css      art direction, mobile-first, logical properties (RTL-safe)
script.js       IntersectionObserver reveals, header condense, booking dock
assets/         al-basma-complex.jpg (1200×900, optimised, lazy-loaded)
```

## Notes

- Booking CTA (hero, sticky header, services, hours, contact, mobile dock) → WhatsApp `wa.me/962797088666`.
- Directions button → the clinic's Google Maps listing; embedded map iframe in the location section.
- 4.9 Google rating used as the credibility anchor. No fabricated testimonials, pricing, or credentials.
- Motion is transform/opacity only and fully respects `prefers-reduced-motion: reduce`.

---

Demo by ARO Solutions · https://www.aro.solutions
