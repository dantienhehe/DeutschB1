# DeutschB1

Vietnamese-first web app for Goethe-Zertifikat B1 preparation.

## Current MVP
- Responsive learner dashboard for desktop and mobile.
- Navigation for Lesen, Hören, Schreiben, Sprechen, vocabulary, grammar and learning path.
- Original sample reading/listening-style exercise with answer checking.
- Writing prompt with word counter and speaking preparation prompts.
- Mini grammar quiz and local session progress.
- **Exam resource library** at `/library`, collecting official Goethe adult/youth model sets, Goethe B1 wordlist, official online practice, Hueber sample tests and a clearly separated telc B1 supplementary sample.
- Official PDFs and audio are linked/played from their publishers' sources rather than copied to this repository.

## Tech stack
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- Lucide icons

## Run locally
```bash
npm install
npm run dev
```

## Deployment
Import this GitHub repository into Vercel. Framework preset: Next.js. No environment variables are required for the current demo MVP.

## Content & rights
DeutschB1 is an independent self-study project and is not affiliated with Goethe-Institut, ÖSD, Hueber or telc. Official practice materials remain hosted by their respective publishers and are accessed through source links. The exam resource page separates Goethe-style resources from telc material because the exam formats differ. Any original exercises authored for this app are separate from official tests.

## Next milestones
1. Supabase authentication and persistent progress.
2. More original Goethe B1-style practice content for all four modules.
3. Timed mock exam flow and skill analytics.
4. Optional AI feedback for writing and speaking after API configuration.