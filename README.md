# DeutschB1

A Vietnamese-first self-study web app for Goethe-Zertifikat B1.

## Implemented study features

- Personal study workspace: dashboard, module navigation, skill progress and results history.
- Lesen: 30 original practice items across five reading groups, instant answer feedback, Vietnamese explanations and a 65-minute exam mode.
- Hören: 30 original listening items across four listening groups. German text-to-speech uses an installed device/browser German voice (auto-prefers de-DE), with selectable voice and playback speed, transcript reveal during practice, and a 40-minute exam mode. This is synthetic speech, not official Goethe exam audio.
- Schreiben: all three writing tasks with word counts, autosaved drafts, sample responses, requirements checklist and a four-criterion self-assessment; 60-minute mode.
- Sprechen: all three speaking parts, prompts, planning cues, German Redemittel, browser speech recognition (when supported), saved transcripts, 15-minute preparation and 15-minute pair-exam simulation, plus self-assessment.
- Wortschatz: B1 flashcards with Vietnamese meanings, German examples and local spaced-repetition scheduling.
- History: saves completed quiz results and self-assessment results locally; progress can be exported as a JSON backup.
- Exam resource library at `/library`: publisher-hosted Goethe model sets, audio resources, Goethe wordlist, online sample practice, Hueber resources and separately-labelled telc practice.

## Tech stack

- Next.js 16 / React 19 / TypeScript
- Tailwind CSS v4 and custom responsive CSS
- Browser localStorage for personal drafts, study history and vocabulary review
- Web Speech API for device German text-to-speech and optional speech recognition

## Local development

```bash
npm install
npm run dev
```

## Data and privacy

The current self-study edition stores progress and drafts locally in the browser on the device used. It does not yet provide user accounts, cross-device sync, cloud database backups or AI examiner grading. Speech recognition and text-to-speech are browser/device-dependent and may use the browser/platform speech service. Installed German voices and their sound quality vary by device; use the official Goethe audio links in the library for authentic exam recordings. Do not store sensitive personal information in study drafts.

## Exam accuracy and content

The app follows the public Goethe B1 module durations and module structure for practice: Lesen (65 minutes, 30 items), Hören (approx. 40 minutes, 30 items), Schreiben (60 minutes, 3 tasks), and Sprechen (approx. 15 minutes as a pair exam; separate preparation time applies). The pass threshold is 60/100 for each module. Reading/listening practice scores are calculated from the 30-item checkpoint count using the published 3.33 conversion. Writing and speaking scores in this app are self-assessments, not official or AI-issued Goethe scores.

Original questions in `lib/practice-data.ts` are independent practice content, not copied official exam questions. Official PDFs, audio, videos and publisher materials remain hosted by their publishers and are opened through source links. DeutschB1 is not affiliated with Goethe-Institut, ÖSD, Hueber or telc.

## Automatic deployment

Vercel native Git deployment requires the GitHub account to be added to the Vercel account's **Login Connections** and the repository to be selected as the project's connected Git repository. The connected GitHub repository automatically triggers a Vercel production deployment when changes are pushed to the `main` branch.