# Duru Garden — Botanik Sığınak

Bir spa sitesi değil, bir bahçeye giriş. Next.js App Router · JavaScript · Tailwind CSS v4 · Framer Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages

| Route        | Chapter                                                                     |
| ------------ | --------------------------------------------------------------------------- |
| `/`          | Hero → Manifesto → Ritüeller → Yolculuk (horizontal) → Mekân → Galeri → Misafirler |
| `/hizmetler` | Filterable editorial service spreads + gift card                            |
| `/galeri`    | Depth masonry + cinematic lightbox (keyboard / drag)                        |
| `/iletisim`  | Address, line-drawn map, hours, demo contact form, FAQ                      |
| `/randevu`   | Full-page booking (`?ritual=<service-id>` pre-selects a ritual)             |

The booking overlay can be opened from anywhere through `useBooking().openBooking(serviceId?)`.

## Demo booking — important

`lib/booking.js` is **frontend-only**:

- availability is simulated deterministically (Mondays closed, ~30% of slots "taken", slots within 1 hour are disabled);
- confirmations are stored only in the visitor's `localStorage` (`duru-garden:demo-bookings`);
- nothing is sent to a server. The UI labels this clearly with a **Demo** badge and notices.

To go live, replace `simulateSubmit` / `saveBooking` / `slotStatus` with real API calls.

## Design system

- Tokens: `app/globals.css` (`forest`, `botanical`, `moss`, `parchment`, `sand`, `gold`, `bronze` for small text on parchment).
- Type: Cormorant (display serif) + Manrope (sans), both with `latin-ext` subsets for Turkish.
- Signature pieces live in `components/ui/`: `Frame` (clip-path reveal + parallax + organic masks), `SplitText`, `Botanical` (procedural line art), `CircleBadge`, `SectionMark`.
- Hero colour-flip: the headline is rendered twice and the parchment copy is clipped to the arched frame (`.hero-frame` / `.hero-clip` share the same geometry).
- Reduced motion: `MotionConfig reducedMotion="user"` plus the hydration-safe `useReduced()` hook, which turns off parallax, pinning and scroll-linked effects.

Photography: Unsplash (`assets/images`, statically imported for automatic blur placeholders).
