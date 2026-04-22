# Build Task: work-hour-tracker

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: work-hour-tracker
HEADLINE: Anonymous tracker for actual vs reported work hours
WHAT: Anonymous time tracker that logs actual work hours vs what you report to managers. Shows the gap between productive time and billable/reported hours with zero identifying data stored.
WHY: Remote workers face constant pressure to appear busy while actual productivity happens in bursts. Current tools either expose too much data to employers or don't capture the reality of modern knowledge work patterns.
WHO PAYS: Remote employees and freelancers at companies with strict time reporting requirements. Particularly valuable for developers, consultants, and creative professionals who need to understand their real productivity patterns without employer surveillance.
NICHE: productivity-tools
PRICE: $$8/mo

ARCHITECTURE SPEC:
A privacy-first Next.js web app with local storage for time tracking data and encrypted cloud sync for premium users. Uses a simple timer interface with dual tracking (actual vs reported hours) and anonymous analytics dashboard.

PLANNED FILES:
- app/page.tsx
- app/tracker/page.tsx
- app/dashboard/page.tsx
- app/api/sync/route.ts
- app/api/webhooks/lemonsqueezy/route.ts
- components/Timer.tsx
- components/TimeEntry.tsx
- components/Dashboard.tsx
- components/PricingCard.tsx
- lib/storage.ts
- lib/encryption.ts
- lib/lemonsqueezy.ts
- types/time-entry.ts

DEPENDENCIES: next, tailwindcss, @lemonsqueezy/lemonsqueezy.js, recharts, date-fns, crypto-js, zustand, lucide-react

REQUIREMENTS:
- Next.js 15 with App Router (app/ directory)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components (npx shadcn@latest init, then add needed components)
- Dark theme ONLY — background #0d1117, no light mode
- Stripe Payment Link for payments (hosted checkout — use the URL directly as the Buy button href)
- Landing page that converts: hero, problem, solution, pricing, FAQ
- The actual tool/feature behind a paywall (cookie-based access after purchase)
- Mobile responsive
- SEO meta tags, Open Graph tags
- /api/health endpoint that returns {"status":"ok"}
- NO HEAVY ORMs: Do NOT use Prisma, Drizzle, TypeORM, Sequelize, or Mongoose. If the tool needs persistence, use direct SQL via `pg` (Postgres) or `better-sqlite3` (local), or just filesystem JSON. Reason: these ORMs require schema files and codegen steps that fail on Vercel when misconfigured.
- INTERNAL FILE DISCIPLINE: Every internal import (paths starting with `@/`, `./`, or `../`) MUST refer to a file you actually create in this build. If you write `import { Card } from "@/components/ui/card"`, then `components/ui/card.tsx` MUST exist with a real `export const Card` (or `export default Card`). Before finishing, scan all internal imports and verify every target file exists. Do NOT use shadcn/ui patterns unless you create every component from scratch — easier path: write all UI inline in the page that uses it.
- DEPENDENCY DISCIPLINE: Every package imported in any .ts, .tsx, .js, or .jsx file MUST be
  listed in package.json dependencies (or devDependencies for build-only). Before finishing,
  scan all source files for `import` statements and verify every external package (anything
  not starting with `.` or `@/`) appears in package.json. Common shadcn/ui peers that MUST
  be added if used:
  - lucide-react, clsx, tailwind-merge, class-variance-authority
  - react-hook-form, zod, @hookform/resolvers
  - @radix-ui/* (for any shadcn component)
- After running `npm run build`, if you see "Module not found: Can't resolve 'X'", add 'X'
  to package.json dependencies and re-run npm install + npm run build until it passes.

ENVIRONMENT VARIABLES (create .env.example):
- NEXT_PUBLIC_STRIPE_PAYMENT_LINK  (full URL, e.g. https://buy.stripe.com/test_XXX)
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY  (pk_test_... or pk_live_...)
- STRIPE_WEBHOOK_SECRET  (set when webhook is wired)

BUY BUTTON RULE: the Buy button's href MUST be `process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK`
used as-is — do NOT construct URLs from a product ID, do NOT prepend any base URL,
do NOT wrap it in an embed iframe. The link opens Stripe's hosted checkout directly.

After creating all files:
1. Run: npm install
2. Run: npm run build
3. Fix any build errors
4. Verify the build succeeds with exit code 0

Do NOT use placeholder text. Write real, helpful content for the landing page
and the tool itself. The tool should actually work and provide value.
