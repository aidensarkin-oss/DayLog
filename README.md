# DayLog

**Your day, understood.** — A voice/text day journal that uses Claude AI to extract insights, track goals, and reveal productivity trends.

## What It Does

- **Log by voice or text** — describe your day naturally; Claude extracts wake time, sleep, meals, workout, mood, and productivity score (0–100)
- **Goal tracking** — calories, protein, activity, water, sleep, steps (all customizable)
- **Trends view** — rolling average score, bar chart of daily scores, goal completion rates
- **Streaks & heatmap** — consecutive days each goal was hit, 7-day grid visualization
- **Offline-ready** — all data stored in `localStorage`; PWA-installable

## Setup

### 1. Install dependencies

```bash
cd daylog
npm install
```

### 2. Configure environment

Edit `.env` and add your Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-your-key-here
PORT=3001
```

Get a key at [console.anthropic.com](https://console.anthropic.com).

### 3. Run locally

Open two terminals:

```bash
# Terminal 1 — Express API server
npm run server

# Terminal 2 — Vite dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Deployment (Railway — recommended)

Railway runs both the frontend build and Express backend from a single repo with zero config.

1. Push the repo to GitHub
2. Go to [railway.app](https://railway.app) → **New Project** → **Deploy from GitHub repo**
3. Select this repo
4. In **Variables**, add `ANTHROPIC_API_KEY`
5. Railway auto-detects Node and runs `npm run build` + serves via Express

Add a `Procfile` if needed:
```
web: node server/index.js
```

Alternatively, **Render** (free tier) works the same way. For Vercel, add a `api/parse.js` serverless function.

## Voice Input Note

Voice recording uses the Web Speech API and **requires Chrome or Edge on HTTPS** (or `localhost`). Safari and Firefox do not support `SpeechRecognition`. On production, Railway/Render provide HTTPS automatically.

## Tech Stack

- **Frontend**: Vite + React, Tailwind CSS v4
- **Backend**: Express, Anthropic SDK (`claude-sonnet-4-20250514`)
- **Fonts**: Cormorant Garamond + Lato (Google Fonts)
- **Storage**: localStorage (no database required)
