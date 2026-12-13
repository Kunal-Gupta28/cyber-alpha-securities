# Cyber Alpha Security — Client

Next.js App Router client using TypeScript and Tailwind CSS.

## Start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`. The API URL defaults to `http://localhost:4000` and can be changed with `NEXT_PUBLIC_API_URL`.

## Included routes

- `/` — public landing page
- `/training` — OACP and cyber-security training overview
- `/about` — learning approach
- `/student-access` — portal status page
- `/terms`, `/privacy`, `/cancellation-refund` — policy drafts requiring owner and legal review

Selective scroll reveals use Motion. The Lottie wrapper accepts an owner-approved local animation JSON and respects reduced-motion preferences. No Three.js is used.
