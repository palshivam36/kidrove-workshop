# Kidrove — AI & Robotics Summer Workshop Landing Page

A landing page + registration flow for Kidrove's **AI & Robotics Summer
Workshop**, built as a two-part project:

- **`frontend/`** — React 18 + TypeScript + Tailwind CSS (Vite)
- **`backend/`** — Express + TypeScript API with optional MongoDB persistence

```
kidrove-workshop/
├── frontend/   # Landing page + registration form
└── backend/    # POST /api/enquiry and supporting routes
```

## Workshop details shown on the page

| Field      | Value                          |
| ---------- | ------------------------------ |
| Age group  | 8–14 Years                     |
| Duration   | 4 Weeks                        |
| Mode       | Online                         |
| Fee        | ₹2,999                         |
| Start date | 15 July 2026                   |

All page content (title, description, learning outcomes, FAQs) lives in
[`frontend/src/data/workshop.ts`](frontend/src/data/workshop.ts), so updating
copy doesn't require touching any component.

## Design notes

The visual language is built around the subject — circuits and robotics —
rather than a generic landing-page template:

- **Color tokens**: Ink Navy `#12142B` (backgrounds/headings), Cloud White
  `#FAF9F6` (light sections), Circuit Teal `#00C9A7` (primary accent), Spark
  Coral `#FF6F59` (CTAs), Slate `#5B6178` (secondary text on light sections).
- **Type**: Space Grotesk for display headings, Inter for body copy,
  JetBrains Mono for data-like labels (ages, fees, dates) — leaning into the
  "spec sheet" feel for the workshop-details cards.
- **Signature element**: a small circuit-node icon (`CircuitNode.tsx`) used
  consistently as the bullet marker across the hero stats and learning
  outcomes, instead of generic checkmarks or numbered badges.

## Getting started

### 1. Backend

```bash
cd backend
cp .env.example .env   # adjust PORT / MONGODB_URI / CLIENT_ORIGIN if needed
npm install
npm run dev             # starts on http://localhost:5000
```

MongoDB is **optional**. If `MONGODB_URI` is missing or unreachable, the API
still responds successfully to `/api/enquiry` — it simply logs the
submission to the console instead of persisting it. This keeps the form
working in evaluation/demo environments without a database.

### 2. Frontend

```bash
cd frontend
cp .env.example .env   # set VITE_API_URL if the backend isn't on :5000
npm install
npm run dev              # starts on http://localhost:5173
```

Open `http://localhost:5173` — the registration form at the bottom of the
page submits to the backend's `/api/enquiry` endpoint.

## API

### `POST /api/enquiry`

Accepts a registration submission, validates it, and (optionally) persists
it to MongoDB.

**Request body**

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "phone": "9876543210",
  "workshop": "AI & Robotics Summer Workshop"
}
```

`name`, `email`, and `phone` are required. `workshop` is optional and
defaults to the AI & Robotics Summer Workshop.

**Success — `201`**

```json
{
  "success": true,
  "message": "You're enrolled! We'll email the next steps shortly.",
  "data": { "name": "Aarav Sharma", "email": "aarav@example.com", "phone": "9876543210", "workshop": "AI & Robotics Summer Workshop" }
}
```

**Validation error — `400`**

```json
{
  "success": false,
  "message": "Please fix the highlighted fields.",
  "errors": { "email": "Email format is invalid." }
}
```

### `GET /api/health`

Simple liveness check, returns `{ "success": true, "message": "API is running." }`.

## Deployment

This project wasn't deployed from the sandbox it was built in (no outbound
network access there), but it's set up to deploy cleanly:

- **Frontend** → Vercel or Netlify. Build command `npm run build`, output
  directory `dist`. Set `VITE_API_URL` to the deployed backend URL.
- **Backend** → Render, Railway, or Fly.io. Build command `npm run build`,
  start command `npm start`. Set `PORT`, `MONGODB_URI` (e.g. a free MongoDB
  Atlas cluster), and `CLIENT_ORIGIN` to the deployed frontend URL.

After deploying, add the links here:

- **GitHub repository:** _add link_
- **Live demo:** _add link_

## Approach & improvements (submission note)

I built this as two independent apps — a Vite + React + TypeScript +
Tailwind frontend and an Express + TypeScript API — so either side can be
deployed or replaced without touching the other. The visual direction draws
from the workshop's subject itself: a deep-navy "circuit board" background,
a teal/coral accent pair, and a recurring circuit-node icon used as the
page's one signature element instead of generic checkmarks. The registration
form validates name, email, and phone client-side before hitting
`POST /api/enquiry`, which re-validates server-side, persists to MongoDB
when configured, and degrades gracefully (logging instead of failing) when
no database is connected. Given more time, I'd add automated tests
(Jest/Supertest for the API, React Testing Library for the form), an admin
view to list enquiries, email confirmations via a transactional provider,
and rate-limiting on the API to prevent spam submissions.
