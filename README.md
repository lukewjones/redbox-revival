# Pay for the movie. Not the month.

A concept site welcoming Redbox back. Not affiliated with Redbox. Every title,
price and figure is illustrative.

One static page: Next.js (App Router), React, TypeScript strict. No backend.

```bash
npm install
npm run dev        # http://localhost:3217 via .claude/launch.json, or any port
npm run build      # static export to out/
npm run serve      # serve out/ on http://127.0.0.1:3218
npm run typecheck
```

## Where things live

- `src/content/` — the invented data and its types. A title has one tier; a
  tier's flag and ink are fixed by its id; poster art can't use the brand red;
  one-sheets can only name titles that exist.
- `src/lib/money.ts` — branded cents and the year-of-subscriptions-vs-rentals
  comparison, including the verdicts that go against the argument.
- `src/art/` — every illustration, as pure SVG components built from
  `primitives.tsx` and the palette in `globals.css`. Server-rendered.
- `src/motion/` — the scroll engine. `director.ts` holds the one passive scroll
  listener and the single read-then-write animation frame. `Hold` and `Reveal`
  register elements through ref callbacks. No React state is touched on scroll.
  `query.ts` decides motion and pinning once, in `<head>`, before first paint.
- `src/kiosk/` — the live layer over the machine: the glass and the slot.
- `src/sections/` — the page, top to bottom: hero; one pinned sequence in
  which the out-of-service kiosk switches back on, shows how it works (tap a
  film, take the disc) and then morphs into a TV and a phone, each in its own
  scene; prices; the math (calculator folded under it); snack night (scan the
  QR on the popcorn box); new this week; welcome back with the 2-for-1 first
  night; and the billboard as the footer.

## Motion rules

- Holds pin only with motion allowed, a fine pointer, and a window at least
  880 × 680. Otherwise they are ordinary sections with every beat visible.
- Each hold says how long it holds, counts its beats, and has a skip link.
- Things arrive once and then stay still. The exceptions are deliberate: the
  "Now showing" ticker (pauses on hover or focus), the lot lights warming up on
  load, and the switch that powers the 2024 machine back on.
- Everything that moves stands down under reduced motion.
