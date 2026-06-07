# Essay Vault - Architecture & Soul

## Purpose
A high-performance, scalable platform for college applicants to publish their "wasted" essays, build a profile, and receive feedback through a moderated comments queue.

## Tech Stack
- **Frontend/Backend**: Next.js 15 (App Router)
- **Auth**: Clerk (Robust, scalable, email auth)
- **Database**: PostgreSQL (Neon or Supabase)
- **ORM**: Drizzle ORM (SQL Injection security)
- **Rate Limiting**: Upstash Redis + `upstash/ratelimit`
- **UI**: Tailwind CSS + Shadcn UI + Lucide React
- **Hosting**: Vercel

## Database Schema (`src/db/schema.ts`)
- `profiles`: userId (Clerk), username, bio, college_choice
- `essays`: id, userId, title, content, prompt, college, status (draft/published), createdAt
- `comments`: id, essayId, userId, content, createdAt

## Security
- SQL Injection: Prevented via Drizzle ORM parameterized queries.
- Rate Limiting: Middleware implementation using Upstash.
- Auth: Server-side validation via Clerk middleware.

## UI Requirements
- "Awesome" aesthetics: Dark mode support, fluid typography, elegant essay cards.
- Responsive: Mobile-first design for reading on the go.
