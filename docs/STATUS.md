# Project Status — JMZ Development & Solutions website

_Last updated: 2026-12-18 — update at the close of any Level 2+ change._

## Where we are

Phases 1–3 of the master document (§71) are done in structure and copy. The
page had only one wow moment (the hero), so the design phases 4–10 are being
rebuilt around **one 3D system that travels the whole page**
([ADR 0002](adr/0002-gsap-three-single-scene.md)): Three.js + GSAP, the
system beside the content (never behind text), moving between sections and
resting while people read. Every section's state is now built
([ADR 0003](adr/0003-system-formations-per-section.md)): hero, Services,
Understand, Work and Contact, each with its static SVG fallback. All of it is
awaiting the owner's visual review. SEO is planned ([seo-plan.md](seo-plan.md))
and parked until there is a domain.

## Roadmap

| Phase | Status | Notes |
| --- | --- | --- |
| 1 — Foundation | ✅ done | Tokens, Geist, layout grid, `<main>`, skip link |
| 2 — Navigation | ✅ done | Sticky header, scroll-spy, `<dialog>` mobile menu, footer |
| 3 — Hero | 🔄 review | 3D system assembles on entry; SVG fallback |
| 4 — Understand | 🔄 review | Fragments → modules, scrubbed by the three steps |
| 5–6 — Services + Systems | 🔄 review | Plan opens into three layers; the one being read lights (wow 2) |
| 7 — Work (+ Capability) | 🔄 review | A shape per project, hover shows what it does (wow 3) |
| 9 — About / Approach | ✅ copy | System rests (no slot) |
| 10 — Contact | 🔄 review | System converges; the form wakes it; channel deferred |
| 11–14 — Polish, perf, a11y, QA | 🔄 review | Responsive polish (320px–1440px, landscape), `gsap.matchMedia()` sync, CSS DRY consolidation (`section-list.css`, `reset.css` first) done; real-device testing still mandatory (ADR 0002) |
| SEO (§53) | 📋 planned | Implement when the domain exists |
| 404 (§66) | ✅ done | Branded 404 page using `BaseLayout` (`src/pages/404.astro`, `src/styles/not-found.css`) |

## Decisions (§82)

| Topic | Decision | Where |
| --- | --- | --- |
| Motion | One persistent Three.js scene driven by GSAP + ScrollTrigger; reveals in CSS; Anime.js removed | [ADR 0002](adr/0002-gsap-three-single-scene.md) |
| System rules | Never behind text; moves between sections, rests while reading; no scrolljacking; message first | ADR 0002 |
| Signature system data | One layout for SVG fallback and 3D | `src/data/system.ts` |
| Section states | One formation per slot, one renderer; formations are data, fallbacks are projected from them | [ADR 0003](adr/0003-system-formations-per-section.md), `src/data/formations.ts` |
| Favicon | The system at icon size, core lit | `public/favicon.svg` (+ `.ico`, `apple-touch-icon.png`) |
| Fonts | Geist + Geist Mono (self-hosted variable woff2) | `src/styles/tokens/typography.css` |
| Theme / accent | Dark base (`#0b0b0a`), single amber accent (`#d6a56b`); the 3D reads these tokens | `src/styles/tokens/design-tokens.css` |
| Copy | Hero "Convertimos tu idea en software."; global audience; every headline web-verified as original | [docs/copy.md](copy.md) |
| Page structure | Six sections (owner); Systems and Capability live inside Services and Work | — |
| Work section | Real projects only, ERPs without client names | `src/data/projects.ts` |
| Contact | 4-field form shell (§52); mailto until a provider is chosen | `src/components/CTA.astro` |
| WhatsApp | +593 96 378 7516: pill in Contact, footer, mobile menu, and a floating shortcut hidden over the hero, Contact, and footer | `src/data/navigation.ts`, `WhatsAppButton.astro` |
| SEO | WebSite + Organization JSON-LD, canonical, OG/X, sitemap, robots | [seo-plan.md](seo-plan.md) |

## Blocked / pending owner

- Domain (blocks SEO implementation and deploy).
- "ERP multiempresa" wording — confirm.
- LinkedIn; form provider and analytics (§52, §56) — deferred. The email
  works once the domain exists.
- No testimonials (owner decision). Work shows only projects JMZ can
  attribute to itself; private client work stays out.

## Pending owner

- Visual review of all five 3D states (desktop and phone).
- Understand title "Antes del cómo, el para qué." — keep or change.

## Next steps

1. Owner review; adjust formations/timings from feedback.
2. Real-device pass (iOS Safari, mid-range Android): Work grid with several
   systems on screen, sticky intros, touch emphasis.
3. Phases 11–14 real-device QA, SEO, deploy.

## Motion system

- 3D: `src/scripts/system/` — `support` (device check), `palette` (tokens),
  `build` (hero objects), `formation` (any formation), `projection` (rest
  pose, shared with the SVG fallback), `stage` (renderer, on-demand render,
  multi-slot mapping), `pointer` (system-wide lean), section states `hero`,
  `services`, `understand`, `work`, `contact`, and `scene` (lazy entry).
- A new state: add its formation to `src/data/formations.ts`, drop
  `<SystemSlot state="…" formation={…} />` into the section's visual column,
  and add its choreography next to `hero` (wired in `scene.ts`).
- Text motion (`src/scripts/text-motion.ts`, `text-motion.css`): `data-split`
  headings rise word by word, `data-decode` eyebrows resolve from scrambled
  mono characters, `data-line` rules draw themselves, and in `data-step`
  lists the item crossing the middle of the screen lights its rule and number
  (in sync with the 3D). Off with reduced motion, except the reading highlight.
- Section spacing: one token, `--section-space` (`design-tokens.css`).
- Scroll reveal: `data-reveal` + tokens in `src/styles/motion.css`; never on
  an element with its own hover transitions (wrap it instead).
- Hero copy entrance: CSS keyframes, same tokens, no JS.
