# Project memory

## Product intent & audience

- SVSLASER: premium one-page landing site (Vite + React) for a laser business; goal is to showcase services, portfolio, and convert visitors into clients via WhatsApp queries.
- Audience: potential customers of laser services (Spanish-speaking, Argentina — site copy is in rioplatense/Latin American Spanish).
- Hard rule from user: never invent business facts (services, prices, location, history, contact). Unfilled data uses clearly marked placeholders (`[Editar]`, `[Dato pendiente]`).

## Brand personality & voice

- Professional, precise, innovative, tech-forward, quality-driven, trustworthy.
- Voice: concise, confident, agency-quality Spanish copy; no endless paragraphs, no emojis as icons.
- Brand identity now anchored in a "fire/embers" visual concept: heat, intensity, precision.

## Visual design & UX direction

- **Color palette (user-defined, applied site-wide):** bright golden yellow `#FCB42C` (primary action color), intense orange `#E74D02`, rust red `#B62602` (glows/gradients), deep blood red `#9A0000` and burnt dark brown `#611511` (deep accents). Deep black background, high contrast.
- Light effects (hero glow, laser scan line, contact panel gradients) styled as embers/sparks; previous green/blue accent palette fully removed from all components, favicon, and meta theme color.
- Tech-minimalist, sophisticated aesthetic; clean hierarchy, generous whitespace, subtle borders, laser-tech-inspired graphics (animated light scan).
- Reveal-on-scroll animations, button micro-interactions, elegant hover states, smooth scrolling, smooth gallery lightbox transitions. Must respect `prefers-reduced-motion`.
- Structure: sticky navbar (frosted-glass on scroll, working mobile hamburger menu), Hero with dual CTA ("Solicitar presupuesto" primary, "Ver nuestros trabajos" secondary), Services cards (editable), masonry portfolio with lightbox (keyboard/arrows/Esc), About, Differentials (5 value blocks), conversion CTA panel, Contact (info + validated form that opens WhatsApp with prefilled message), Footer with secondary nav, legal, copyright.
- Avoid: generic AI-looking layouts, repetitive cards, excessive gradients, exaggerated shadows, decorative dead buttons.
- Responsive as a designed mobile experience (iPhone through desktop).
- Accessibility: semantic tags, adequate contrast, valid forms.
- Next visual step suggested: replace stock photos with fire/laser warm-toned reference images matching the palette.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind CSS, lucide-react icons; no extra UI/icon packages. `@/` alias maps to `src/`.
- All editable business content centralized in `src/content.ts` (clearly commented).
- No backend, auth, or database — pure static one-page site.
- Gallery uses clearly-labeled stock reference photos; real workshop photos to replace later.
- WhatsApp integration prepared (buttons + form builds prefilled message) pending the real number — keep reference to where the number goes; never store actual numbers/tokens.
- SEO basics + Open Graph metadata implemented; no console errors, no broken links tolerated.
- A transient dev-server error related to `@/` alias appeared during file writes; Vite config was verified correct and build passes.

## Open questions & assumptions

- Real WhatsApp number, Instagram, location, schedules, email, and legal notice still pending — all placeholders awaiting user data.
- Actual service list and real company/about copy not yet provided; three provisional service cards in place.
- Real portfolio photos needed to replace labeled stock images (ideally warm fire/laser tones to match the new palette).
- Palette is now user-confirmed; no brand-guideline conflicts expected beyond it.