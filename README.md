# Cyber Alpha Security

Starter workspace for a premium cyber-security education platform covering OACP and cyber-security training.

## Structure

- `client/` — Next.js App Router website, TypeScript, and Tailwind CSS.
- `server/` — Node.js + Express API with MongoDB/Mongoose.
- `PROJECT_SPEC.md` — project brief, product requirements, design direction, and implementation plan.

## Requirements

- Node.js 20.9 or newer for the current Next.js app.
- MongoDB connection string for persistent API data. The API can start without MongoDB for the health endpoint; database-backed routes report service unavailability until connected.

## Run locally

In separate terminals:

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

```bash
cd client
cp .env.example .env.local
npm install
npm run dev
```

The client runs at `http://localhost:3000`; the API defaults to `http://localhost:4000`. Set `NEXT_PUBLIC_API_URL` in `client/.env.local` if the API runs elsewhere.

## Current scope

The landing experience and public course catalog are scaffolded. The API includes a health endpoint and a MongoDB-backed public course endpoint with an intentionally empty catalog. Authentication, enrollment and payment, instructor/admin uploads, and protected video delivery are described as future implementation work in `PROJECT_SPEC.md`; no provider has been selected or implied.

## Motion and accessibility

Lottie and Motion are available for targeted hero/section animation. Keep motion limited to selected attention points and respect `prefers-reduced-motion`. There is no Three.js dependency.
