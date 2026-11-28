# MOS Careers (prototype)

AI career tools for MOS Edtech: CV review, a CV builder tailored to a job ad, and text mock interviews.
Built with Next.js 16, Tailwind CSS 4 and the Claude API.

## Run it

```bash
npm install
cp .env.example .env.local   # add ANTHROPIC_API_KEY to use real AI
npm run dev
```

Open http://localhost:3000. Without an API key every AI feature returns sample responses, so the whole flow can be demoed for free.

## What's in the prototype

| Screen | Path | Notes |
|---|---|---|
| Home | `/` | Links to the three tools, MOS Learn/Business waitlist via WhatsApp |
| CV Review | `/cv-review` | Upload PDF/.docx + optional job ad → score, hiring-software check, missing keywords, rewritten bullets |
| CV Builder | `/cv-builder` | Profile + job ad → tailored CV and cover letter, 3 templates, Save as PDF (print) / Word (.doc) |
| Mock Interview | `/interview` | Question bank (`src/lib/questionBank.ts`) + job-specific questions, AI follow-ups, scored report |
| Dashboard | `/dashboard` | Saved CVs and interview reports, delete my data |

AI calls live in `src/app/api/*/route.ts` and `src/lib/ai.ts`. They use structured JSON output and
server-side refusal fallbacks. Candidate text is wrapped in tags and treated as data.

## Prototype limits (next steps for Phase 1)

- All tools are free for now. Each visitor is limited to 60 AI requests an hour (`AI_REQUESTS_PER_HOUR`, in-memory in `src/lib/rateLimit.ts`); move the limit to a shared store before running more than one server.
- CVs and reports are stored in the browser (`localStorage`). Move to Supabase with logins.
- Paid plans (Paystack MoMo + card) come later.
- Word export is HTML saved as `.doc`; switch to a real `.docx` generator if needed.
