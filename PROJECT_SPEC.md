# Cyber Alpha Security — Project Prompt & Specification

## Product brief

Build a premium cyber-security education website for OACP and cyber-security training. The website needs marketing landing pages, a paid student experience for video lectures, and policy pages for terms, privacy, and cancellation/refund. Preserve “OACP” as the supplied course acronym. Do not expand it or invent a certification body, curriculum, accreditation, or provider-specific claims until the owner supplies authoritative details.

## Stack and repository shape

- `client/`: Next.js App Router, TypeScript, Tailwind CSS.
- `server/`: Node.js, Express, TypeScript, MongoDB with Mongoose.
- Separate client and API processes, configured with environment variables.
- Use semantic HTML, accessible controls, and responsive layouts.
- Use relative sizing where appropriate; the document shell should occupy the viewport (`100vw`/`100vh` or dynamic viewport equivalents) and fluid type/spacing should use `clamp()`.
- No Three.js.

## Audience and outcomes

Prospective learners should quickly understand who training is for, what they will learn, how the learning experience works, and how to take the next step. Enrolled learners should ultimately be able to access purchased courses and resume protected video lectures. The marketing experience must distinguish verified facts from details that still require owner input.

## Public information architecture

1. Home: value proposition, OACP/cyber-security training paths, learning approach, course preview, trust signals backed by real evidence, FAQs, and enrollment CTA.
2. Training/course catalog: filterable course listings, clear levels, outcomes, syllabus, duration, prerequisites, and price once supplied.
3. Course detail: curriculum, instructor credentials, format, access terms, and purchase CTA.
4. About: organization, instructors, teaching approach, and verifiable credentials.
5. Contact/support: clear support channels and response expectations supplied by the owner.
6. Terms of service.
7. Privacy policy.
8. Cancellation/refund policy.

## Student experience (target scope)

- Account creation, sign-in, password recovery, and account management.
- Purchased/enrolled course library and progress tracking.
- Course modules and lessons with protected video playback, captions/transcripts where available, and resume support.
- Server-side authorization checks for every lesson and media playback request.
- Admin/instructor workflows for creating courses, uploading/replacing lecture media, organizing modules, and publishing content.
- Secure payment and webhook-based enrollment fulfillment after a payment provider is selected.

The starter does not implement these account, purchase, upload, or streaming flows yet. Do not expose private media through public asset paths. Select payment, identity, video hosting, tax, and email providers with the owner before production implementation.

## API and data direction

Starter endpoints:

- `GET /api/health` — process and MongoDB connection status.
- `GET /api/courses` — published public course metadata; returns 503 while MongoDB is disconnected.

Initial course model fields: title, slug, summary, category, level, published, optional price/currency, timestamps. Future entities: users, enrollments, course modules/lessons, lesson progress, payment events, upload/media assets, and audit events. Enforce validation, authorization, idempotent payment webhook processing, and least-privilege access as those features are implemented.

## Visual system

- Premium, confident cyber-security education brand with a dark graphite/near-black base, warm neutral text, and a precise electric-lime or green signal accent.
- Terminal cues may appear in labels, code-like annotations, and subtle grid/scan textures; preserve legibility and avoid turning the whole experience into a noisy dashboard.
- Use a strong editorial type scale and asymmetric compositions. Avoid generic equal-card grids and glow effects everywhere.
- Motion is selective: one hero visual/terminal reveal and occasional scroll-triggered section entrances. Lottie is available for authored animation assets; Motion is available for scroll/reveal behavior. Provide static fallbacks and honor `prefers-reduced-motion`.
- Keep animation scoped to client components; do not make the whole page a client component just for motion.
- No Three.js or continuous animation loops that compete with course content.

## Responsive and accessibility requirements

- Mobile-first layouts, comfortable touch targets, keyboard navigation, visible focus, descriptive labels, and sufficient contrast.
- Use `min-height: 100svh`/`100dvh` for full-height sections where appropriate, with `100vw`/`100vh` page-shell sizing where useful; avoid horizontal overflow caused by viewport units.
- Use `clamp()` for fluid typography and spacing, with sensible minimums and maximums.
- Respect reduced motion. Do not encode meaning only in color or animation.

## Policy content and legal readiness

Terms, privacy, and cancellation/refund pages are required before launch. Their final content depends on the operator’s legal entity, jurisdiction, contact details, data practices, retention, processors, payment terms, cancellation window, refund eligibility, and statutory obligations. Treat the pages as owner-reviewed content; do not invent legal facts or promise a refund rule without confirmation.

## Security and operations

- Validate and normalize all inputs; use safe error responses and server-side authorization.
- Keep secrets in environment variables and out of source control.
- Apply security headers, explicit CORS origins, rate limits on sensitive routes, and request logging with personal data redaction before production.
- Store lecture media with a provider that supports private assets and short-lived authorized playback URLs; do not serve paid files from a public static directory.
- Add backups, monitoring, deployment configuration, and privacy-aware retention before launch.

## Environment variables

Client: `NEXT_PUBLIC_API_URL` (defaults to `http://localhost:4000`).

Server: `PORT`, `CLIENT_ORIGIN`, `MONGODB_URI`.

## Definition of a production-ready release

- The owner has supplied and approved real course facts, instructor credentials, pricing, terms, privacy details, refund rules, support contacts, and brand assets.
- Auth, purchase fulfillment, entitlements, protected video, progress, and instructor/admin operations work end to end.
- Security review, accessibility review, responsive review, content review, backups, monitoring, and deployment setup are complete.
- Legal/policy content has been reviewed for the actual operator and jurisdictions.
