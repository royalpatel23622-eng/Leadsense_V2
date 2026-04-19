# LeadSense — MVP Deployment Guide

> Built by **Ansh Verma** ([@frame._.craftt](https://www.instagram.com/frame._.craftt))  
> Contact: royalpatel23622@gmail.com

---

## What This Is

LeadSense is a YouTube lead scanner for freelance video editors.
It uses AI to find YouTube channels that need a video editor, scores each one 0–100, and gives you a ready-to-pitch list.

---

## Quick Start (Local)

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# → http://localhost:5173
```

---

## Deploy to Vercel (Free, 5 Minutes)

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"Add New Project"**
4. Select your repository
5. Vercel auto-detects Vite — just click **"Deploy"**
6. Your live URL will be something like `leadsense.vercel.app`

---

## Before Going Live — Checklist

### 1. Change the admin password
Open `src/config.js` and change:
```js
export const ADMIN_PASSWORD = "leadsense2024"
// → Change to something strong, like "LS@Ansh2025!"
```

### 2. Update your details (already done)
In `src/config.js`:
```js
export const FOUNDER = {
  name:      "Ansh Verma",
  email:     "royalpatel23622@gmail.com",
  instagram: "https://www.instagram.com/frame._.craftt...",
}
```

### 3. Update pricing (when ready)
In `src/config.js`, edit `PRICING_PLANS` array.

---

## Connect Real YouTube API (Optional)

Right now LeadSense uses AI to generate realistic leads.
When you're ready to use real YouTube data:

**Step 1:** Get a free API key
1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a project → Enable **"YouTube Data API v3"**
3. Go to Credentials → Create API Key
4. Copy your key

**Step 2:** Update config
Open `src/config.js`:
```js
export const YOUTUBE_API_KEY      = "AIza...your_key_here"
export const USE_REAL_YOUTUBE_API = true   // ← Change to true
```

That's it. The scanner automatically switches to real YouTube data.

**Free quota:** 10,000 units/day — plenty for MVP.
Each search costs ~100 units = 100 searches/day for free.

---

## File Structure

```
leadsense/
├── public/
│   └── favicon.svg          ← Browser tab icon
├── src/
│   ├── App.jsx              ← Page router (main entry)
│   ├── config.js            ← ⭐ All settings live here
│   ├── main.jsx             ← React mount point
│   ├── styles/
│   │   └── global.css       ← Design tokens, animations, utilities
│   ├── pages/
│   │   ├── Landing.jsx      ← Marketing landing page
│   │   ├── Scanner.jsx      ← YouTube lead scanner (main product)
│   │   ├── Signup.jsx       ← Waitlist form + Success page
│   │   └── Admin.jsx        ← Admin login + dashboard
│   ├── components/
│   │   └── Shared.jsx       ← Navbar, Footer, LeadCard, Logo
│   └── utils/
│       └── youtubeApi.js    ← YouTube API + AI mode logic
├── index.html               ← HTML entry point (SEO tags here)
├── vite.config.js           ← Build config
└── package.json             ← Dependencies
```

---

## Admin Dashboard

**URL:** Click "Admin" in the footer or go to your site and click "admin" text

**Default password:** `leadsense2024` (change this!)

**What you can do:**
- See all waitlist signups with their details
- Change status: New → Contacted → Converted
- Email them directly from the dashboard
- Export all signups to CSV
- See leads saved from the scanner

---

## How Scoring Works

Each YouTube channel is scored 0–100:

| Signal | Points |
|--------|--------|
| 10k–50k subscribers | +35 |
| Posts < 2x/month | +30 |
| Poor editing quality | +25 |
| Low engagement rate | +15 |
| Other signals | +10 |

Scores above 80 = 🔥 Hot lead — pitch these first.

You can adjust the scoring weights in `src/config.js` → `SCORING_WEIGHTS`.

---

## Tech Stack

- **React 18** — UI
- **Vite 5** — Build tool (fast dev + small bundle)
- **Claude API** — AI lead generation + pitch writing
- **YouTube Data API v3** — Real channel data (optional)
- **localStorage** — Data persistence (no backend needed for MVP)
- **Vercel** — Deployment (free tier)

---

## Getting Your First Paying Client

Don't wait for signups to come in. Go out and get them:

1. Search Instagram: `#videoeditor` `#youtubeeditor`
2. DM 10 editors with: *"I built a tool that finds YouTube channels needing a video editor. Want free early access?"*
3. Get 3 people to try it
4. Ask them to pay ₹999–₹1,999/month
5. Use that feedback to improve

---

Built with ❤️ by Ansh Verma  
[royalpatel23622@gmail.com](mailto:royalpatel23622@gmail.com)  
[@frame._.craftt](https://www.instagram.com/frame._.craftt)
