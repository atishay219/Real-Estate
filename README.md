# Aurelle Residences — Interactive 3D Luxury Real Estate Showcase

**Tagline:** *Elevated Living. Redefined.*

- **Live Website:** https://real-estate-flame-nine.vercel.app
- **Live Backend API:** https://aurelle-residences-backend.onrender.com
- **Repository:** https://github.com/atishay219/Real-Estate

Aurelle Residences is a single-project luxury property marketing showcase built with Next.js, React Three Fiber, Three.js, and a Bun + Elysia SMTP backend. Visitors can explore a procedural twin-tower 3D development, select individual floors with live 3D geometry highlighting, inspect interactive 3D cutaway floor layouts, review architectural SVG apartment plans, navigate genuine 360-degree equirectangular room panoramas, and submit private viewing inquiries backed by real SMTP email delivery.

---

## Core Features

1. **Interactive 3D Building Hero** — Twin 15-story residential towers, 2-level stone-and-glass podium, cantilevered balconies, rooftop infinity sky deck, landscaped grounds, and `OrbitControls` with Day / Sunset / Night lighting modes.
2. **Interactive Floor Picker** — Select `LEVEL 01` through `LEVEL 15` (via panel or directly on the 3D building), highlighting the chosen floor's 3D slab and facade in champagne gold while smoothly centering the camera.
3. **Interactive 3D Floor View** — 3D cutaway view of the selected floor displaying 4 residences (`3 Bed Corner`, `2 Bed Premium`, `3 Bed Premium`, `2 Bed Corner`) with hover/tap inspection, `Available` / `Reserved` / `Sold` visual states, and unit info cards.
4. **Detailed Architectural Floor Plan** — Clean SVG architectural drawing with room labels, dimensions, walls, doors, windows, furniture silhouettes, compass rose, scale bar, and residence specifications.
5. **Interactive 360° Room Tour** — Genuine inward-facing spherical equirectangular panorama viewer supporting drag-to-look, zoom, and smooth switching between `LIVING + KITCHEN` and `MASTER BEDROOM`.
6. **Private Viewing Booking & Real SMTP Email** — Validated booking form connected to a Bun + Elysia API (`POST /api/bookings`) using Nodemailer to send both a developer sales notification and an automatic visitor inquiry-received email.

---

## Technology Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Three.js, React Three Fiber, Drei, Zustand, Lucide React
- **Backend:** Bun 1.4+, Elysia, TypeScript, Nodemailer, `@elysiajs/cors`
- **Email:** SMTP via Gmail App Password (or any standard SMTP provider)

---

## System Architecture

```text
Next.js Frontend (Vercel)
  │
  ├─ 3D Hero (R3F) ─► Floor Picker ─► 3D Floor Cutaway ─► SVG Floor Plan ─► 360° Tour
  │
  └─ BookingForm ──(HTTPS POST /api/bookings)──► Bun + Elysia Backend (Render / Railway)
                                                   ├─ Rate Limiter + Honeypot
                                                   ├─ Elysia Schema Validation
                                                   ├─ Input & Header Sanitization
                                                   └─ Nodemailer SMTP
                                                        ├─ Developer Inquiry Email
                                                        └─ Visitor Acknowledgment Email
```

---

## Folder Structure

```text
├── frontend/
│   ├── public/panoramas/          # CC0 equirectangular 360° room images
│   └── src/
│       ├── app/                   # App Router pages (/, /about, /residences, /contact)
│       ├── components/
│       │   ├── apartment/         # ApartmentDetails, ApartmentFloorPlan (SVG)
│       │   ├── booking/           # BookingForm, BookingSuccess
│       │   ├── floor-picker/      # FloorSelector
│       │   ├── floor-view/        # FloorScene, ApartmentMesh, ApartmentInfoCard
│       │   ├── hero/              # HeroSection, BuildingScene, BuildingModel, LightingController
│       │   ├── layout/            # Navbar, Footer, LoadingScreen
│       │   ├── tour/              # PanoramaViewer, RoomTabs
│       │   └── ui/                # Button, Card, Modal, WebGLErrorBoundary
│       ├── data/                  # building.ts, floors.ts, apartments.ts, rooms.ts
│       ├── lib/                   # api.ts, validation.ts
│       ├── store/                 # propertyStore.ts (Zustand)
│       └── types/                 # property.ts, booking.ts
└── backend/
    └── src/
        ├── config/                # env.ts, smtp.ts
        ├── controllers/           # booking.controller.ts
        ├── middleware/            # rateLimit.ts
        ├── routes/                # health.routes.ts, booking.routes.ts
        ├── schemas/               # booking.schema.ts
        ├── services/              # booking.service.ts, email.service.ts
        ├── utils/                 # response.ts
        └── index.ts
```

---

## Local Setup

### 1. Backend (Bun + Elysia)

```bash
cd backend
bun install
cp .env.example .env
```

Edit `backend/.env` with your SMTP credentials (see Gmail App Password guide below), then start the server:

```bash
bun run dev
```

The backend runs on `http://localhost:3001`.

### 2. Frontend (Next.js)

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

---

## Environment Variables & Gmail App Password

### Backend (`backend/.env`)

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_gmail_app_password
SMTP_FROM=your_verified_sender@gmail.com
SALES_EMAIL=your_email@gmail.com
FRONTEND_URL=http://localhost:3000
PORT=3001
```

> **Note:** `SMTP_FROM` is optional and defaults to `SMTP_USER`. It is useful when using an SMTP relay like **Brevo** where `SMTP_USER` is a relay login rather than your verified sender email.

### Setting Up a Gmail App Password

1. Enable **2-Step Verification** on your Google Account.
2. Go to **Google Account → Security → App passwords**.
3. Generate a new App Password (select **Mail** / **Other**) and paste the 16-character password into `SMTP_PASS`.
4. Never commit `.env` or `.env.local` files to GitHub.

### Frontend (`frontend/.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

---

## API Documentation

- `GET /api/health` — Returns backend service status (`200 OK`).
- `GET /api/bookings/health` — Verifies SMTP configuration and connection readiness without exposing credentials (`200 OK` or `503 Service Unavailable`).
- `POST /api/bookings` — Validates, rate-limits (5 requests / 15 min per IP), sanitizes, and dispatches both the developer inquiry email and visitor acknowledgment email.
  - Success (`200 OK`): `{ "success": true, "message": "Your viewing request has been received." }`
  - Error (`400` / `429` / `502` / `503`): `{ "success": false, "message": "..." }`

---

## 3D & Panorama Asset Attribution

| Asset | Usage | Source | Creator | License | Modifications |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Twin Towers, Podium, Grounds | 3D Architectural Model | Procedural Three.js / R3F | Project-owned | MIT | Original procedural geometry |
| `living-kitchen.jpg` | Living + Kitchen 360° Tour | [Poly Haven (`lebombo`)](https://polyhaven.com/a/lebombo) | Greg Zaal | CC0 | Tonemapped equirectangular JPG |
| `master-bedroom.jpg` | Master Bedroom 360° Tour | [Poly Haven (`hotel_room`)](https://polyhaven.com/a/hotel_room) | Greg Zaal | CC0 | Tonemapped equirectangular JPG |

---

## Deployment

### Backend (Render — Docker / Bun)
1. Deploy the `backend/` directory using `backend/Dockerfile` (or the root `render.yaml` Blueprint) with **Health Check Path** `/api/health`.
2. Set all `SMTP_*`, `SALES_EMAIL`, `FRONTEND_URL` (`https://real-estate-flame-nine.vercel.app`), and `PORT` (`3001`) environment variables in the hosting dashboard.
3. On Render's Free tier, outbound ports `465` and `587` are blocked; use an SMTP relay over port **`2525`** (e.g., `SMTP_HOST=smtp-relay.brevo.com`, `SMTP_PORT=2525`, `SMTP_SECURE=false`, and `SMTP_FROM=<verified-sender-email>`).

### Frontend (Vercel)
1. Import the repository into Vercel and set the **Root Directory** to `frontend`.
2. Add `NEXT_PUBLIC_API_URL` pointing to your deployed backend HTTPS URL.
3. Deploy and test the live booking form end-to-end.

---

## Known Limitations

- Residence availability (`Available`, `Reserved`, `Sold`) and pricing are illustrative pre-completion mock data stored in `frontend/src/data/apartments.ts`.
- Rate limiting in `backend/src/middleware/rateLimit.ts` uses an in-memory map suitable for single-instance deployments; multi-instance scaling should swap to Redis.
