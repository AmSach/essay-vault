# Essay Vault 🏛️

The definitive platform for college applicants to publish, share, and discuss their essays.

## Features
- **Account & Profile**: Robust auth via Clerk.
- **Essay Publishing**: Beautiful writing interface with support for Title, Prompt, College, and Content.
- **Comments Queue**: Feedback loop for every essay.
- **SQL Injection Security**: Powered by Drizzle ORM's parameterized queries.
- **Global Rate Limiting**: Upstash Redis protection.
- **Scalability**: Architecture designed for Vercel Serverless & Distributed Postgres.

## Setup

1. **Clone & Install**:
   ```bash
   git clone <repo-url>
   npm install
   ```

2. **Environment Variables**:
   Copy `.env.example` to `.env.local` and fill in the values:
   - **Clerk**: [clerk.com](https://clerk.com)
   - **Database**: [Neon.tech](https://neon.tech) or [Supabase](https://supabase.com)
   - **Redis**: [Upstash](https://upstash.com)

3. **Database Migration**:
   ```bash
   npx drizzle-kit push
   ```

4. **Run Locally**:
   ```bash
   npm run dev
   ```

## Deployment
Push to GitHub and connect the repository to **Vercel**. Vercel will automatically handle the deployment.
