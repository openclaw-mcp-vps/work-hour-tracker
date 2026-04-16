# Build Task: work-hour-tracker

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: work-hour-tracker
HEADLINE: Anonymous tracker for actual vs reported work hours
WHAT: None
WHY: None
WHO PAYS: None
NICHE: productivity-tools
PRICE: $$8/mo

ARCHITECTURE SPEC:
A privacy-focused web app that lets users anonymously track their actual work hours versus what they report to employers/clients. Built with Next.js and local storage for complete anonymity, with optional premium features for analytics and data export.

PLANNED FILES:
- app/page.tsx
- app/dashboard/page.tsx
- app/api/checkout/route.ts
- components/TimeTracker.tsx
- components/HoursChart.tsx
- components/WeeklyReport.tsx
- components/PricingCard.tsx
- lib/storage.ts
- lib/analytics.ts
- types/index.ts

DEPENDENCIES: next, react, tailwindcss, recharts, date-fns, lucide-react, @lemonsqueezy/lemonsqueezy.js, zustand

REQUIREMENTS:
- Next.js 15 with App Router (app/ directory)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components (npx shadcn@latest init, then add needed components)
- Dark theme ONLY — background #0d1117, no light mode
- Lemon Squeezy checkout overlay for payments
- Landing page that converts: hero, problem, solution, pricing, FAQ
- The actual tool/feature behind a paywall (cookie-based access after purchase)
- Mobile responsive
- SEO meta tags, Open Graph tags
- /api/health endpoint that returns {"status":"ok"}

ENVIRONMENT VARIABLES (create .env.example):
- NEXT_PUBLIC_LEMON_SQUEEZY_STORE_ID
- NEXT_PUBLIC_LEMON_SQUEEZY_PRODUCT_ID
- LEMON_SQUEEZY_WEBHOOK_SECRET

After creating all files:
1. Run: npm install
2. Run: npm run build
3. Fix any build errors
4. Verify the build succeeds with exit code 0

Do NOT use placeholder text. Write real, helpful content for the landing page
and the tool itself. The tool should actually work and provide value.


PREVIOUS ATTEMPT FAILED WITH:
Codex exited 1: Reading additional input from stdin...
OpenAI Codex v0.121.0 (research preview)
--------
workdir: /tmp/openclaw-builds/work-hour-tracker
model: gpt-5.3-codex
provider: openai
approval: never
sandbox: danger-full-access
reasoning effort: none
reasoning summaries: none
session id: 019d94ce-d8eb-78c2-93ca-795db8765a05
--------
user
# Build Task: work-hour-tracker

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: work-hour-tracker
HEADLINE: Anonymous tracker for actual
Please fix the above errors and regenerate.