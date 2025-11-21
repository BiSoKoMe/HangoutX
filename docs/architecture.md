## HangoutX — Build Blueprint

### Business & Product Overview
- **Core Users:** urban explorers, remote workers, tourists, venue owners, tourism partners.
- **Value Propositions:** unified discovery, location-aware search, verified reviews, VIP deals, QPay-powered bookings, analytics for venues.
- **Revenue:** sponsored listings, booking commissions, premium memberships (analytics, campaign boosts).

### Technical Architecture

```
repo
├─ frontend/ (Next.js 14, App Router, Tailwind)
│  ├─ app/ (landing, explore, place detail, profile, admin, auth)
│  ├─ components/ (cards, navigation, admin widgets, booking form)
│  ├─ lib/ (API client, Firebase helpers, mock fallback data)
│  └─ types/ (shared contracts)
└─ backend/ (Express + MongoDB + Firebase Admin)
   ├─ src/config (env, db, firebase)
   ├─ src/models (Place, Review, Booking, Deal, User)
   ├─ src/controllers (places, reviews, bookings, deals, admin)
   ├─ src/services (recommendations, map geocoding, QPay)
   └─ src/routes (REST endpoints with auth middleware)
```

**Integrations**
- Auth: Firebase (ID token verification middleware).
- Maps: Google Maps Geocoding + placeholder UI ready for embed.
- Payments: QPay client credentials → invoice creation + webhooks.
- CI/CD: GitHub Actions → lint/test/build; deploy to Vercel (frontend) + Render/Fly.io (backend).

### API Surface (MVP)
| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/places` | Search places by query/city/tag |
| GET | `/api/places/:id` | Place details + aggregated reviews |
| POST | `/api/places` | Create place (business/admin) |
| GET/POST | `/api/places/:id/reviews` | List & create reviews |
| GET/POST | `/api/bookings` | List/create bookings with QPay invoice |
| GET/POST/PATCH | `/api/deals` | List deals, create/toggle VIP offers |
| GET | `/api/admin/dashboard` | Business metrics snapshot |

### Database Models
- `User`: uid, name, email, role, favorites, preferences.
- `Place`: name, geo, tags, amenities, vip flag.
- `Review`: userId, placeId, rating, comment, media.
- `Booking`: userId, placeId, schedule, party size, payment ref.
- `Deal`: placeId, discount, validity window, promo metadata.

### User Flows
1. **Discovery** → location filters + tags → detail page → booking.
2. **Review Loop** → booking history → rating + comment + media.
3. **Venue Admin** → onboard listing → push VIP deals → review metrics.

### UI / UX Plan
- **Landing:** hero, KPIs, featured cards, VIP carousel.
- **Explore:** filter bar, map preview, responsive grid.
- **Place Detail:** gallery, amenities, booking form, map, review feed.
- **Profile:** bookings timeline, favorites.
- **Admin:** metric cards, action list.
- **Design System:** Tailwind tokens (`primary`, `muted`), rounded surfaces, pill chips, gradient hero.

### 6-Week Roadmap (Reference)
- **Weeks 1–2:** research, partner interviews, infra setup, data modeling, auth config.
- **Weeks 3–4:** build frontend flows, hook search/map, implement bookings + reviews, admin shell.
- **Weeks 5–6:** beta with pilot venues, QA, bug fixes, analytics, launch.

### Marketing & Funding Snapshot
- TikTok/Instagram reels + Facebook community drops.
- Influencer tasting sessions & VIP codes.
- Referral loops: invite friends → free VIP month.
- Partnerships with cafés/restaurants/cinemas for bundle promos.
- Funding: pitch TAM + data moat to angels; tap Startup Mongolia, Mongol Angels, and gov digital grants.

### Scaling Plan
- AI recommendations (collaborative filtering + NLP on reviews).
- Native mobile app (Flutter or React Native) with offline saves.
- Post-MVP: loyalty tiers, live events, AR discovery, corporate dashboards.
- Regional expansion roadmap: UB → regional hubs → APAC partnerships.

### Team Workflow
- Roles: CEO (vision/partners), CTO (delivery), CMO (growth), COO (ops/support).
- Scrum cadence: weekly 30–40 min planning/demo, async daily standups.
- UI workflow: Figma → async comments → C-level approval → dev handoff tickets.

