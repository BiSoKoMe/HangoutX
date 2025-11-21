## HangoutX

Monorepo containing:
- `frontend/`: Next.js 14 + Tailwind CSS app (App Router) for landing, explore, place detail, booking, profile, and admin views.
- `backend/`: Express.js + MongoDB API with Firebase auth middleware, QPay integration stubs, and modular controllers.

### Getting Started

```bash
# Backend Setup
cd backend
cp env.example .env # fill credentials (especially MONGO_URI)
npm install
npm run seed # Seed the database with places
npm run dev

# Frontend
cd frontend
cp env.example .env # Set NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
npm install
npm run dev
```

Frontend dev server runs on `http://localhost:3000`; backend on `http://localhost:5000`.

**Important:** Make sure MongoDB is running before starting the backend. The seed script will populate the database with places matching the mega menu categories.

### Key Features Implemented
- Landing hero, featured places, VIP deals carousel.
- Explore page with filters + map placeholder.
- Place detail page with booking form, amenities, map preview, review feed.
- Profile and admin dashboards with reusable components.
- Express API routes for places, deals, bookings, reviews, and admin stats.
- Mongo models, async controllers, QPay invoice service, Firebase auth middleware.

### Documentation
- Full architecture, roadmap, and go-to-market plan live in `docs/architecture.md`.

### Next Steps
- Connect real Google Maps component and QPay callback webhooks.
- Wire Firebase Auth UI, store ID tokens, and gate admin routes.
- Deploy via Vercel (frontend) + Render/Fly.io (backend) with GitHub Actions CI.

