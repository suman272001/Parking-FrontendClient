# Smart Parking — Frontend (React + Vite)

## Setup

```bash
cd client
npm install
cp .env.example .env    # point VITE_API_URL at your backend
npm run dev
```

Runs on http://localhost:5173 by default. Make sure the backend
(`../server`) is running on the URL set in `VITE_API_URL`.

## Design

- **Palette**: asphalt black, concrete grey panels, signage yellow accent,
  route blue for links/info, chalk white text, go-green / stop-red for
  availability states.
- **Type**: Big Shoulders Display (headlines), Manrope (body), JetBrains Mono
  (prices, slot numbers, timers, OTP codes).
- **Signature visual**: `components/GarageStack.jsx` — five parking-garage
  floor slabs (P4 → G) rendered in real 3D (CSS perspective + Framer Motion),
  scroll-linked so they rotate from a bird's-eye stack down to flat as you
  scroll through the hero, like descending through the levels of a garage.
- Cards on Search results (`LotCard.jsx`) get a subtle mouse-tilt in 3D
  space, and most sections use scroll-triggered reveal animations
  (`whileInView`) rather than everything animating on load.
- Respects `prefers-reduced-motion` globally (see `index.css`).

## Structure

```
src/
├── api/            axios instance + auth/parking/bookings calls
├── context/         AuthContext (JWT + user in localStorage)
├── components/       Navbar, Footer, GarageStack (3D hero), LotCard,
│                     SlotGrid, StatusBadge, ProtectedRoute
├── pages/            Home, Login, Register, Search, LotDetail,
│                     MyBookings, OwnerDashboard, NotFound
└── App.jsx           routes
```

## Flow

1. **Home** — marketing/landing page with the 3D scroll hero.
2. **Search** — share location (or enter lat/lng manually) → nearby lots.
3. **Lot detail** — pick a slot, choose a time window, book (payment is
   simulated to match the backend's `payForBooking` stub) → get a check-in
   code (OTP).
4. **My bookings** — history, cancel upcoming bookings.
5. **Owner dashboard** — create lots, view/check-in/check-out bookings
   across all lots you own (requires the `owner` role at signup).

## Notes for production

- Payment is simulated client-side by calling `/bookings/:id/pay`
  immediately after booking — replace with a real Stripe/Razorpay flow.
- The Search page uses raw lat/lng inputs since there's no geocoding API
  wired up — add one (Google Places / Mapbox) if you want address search.
