# Sports Super Bot

Subscription sports analysis site powered by the xAI Grok API.

## One-Click Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/sports-super-bot)

### Manual Deploy (takes ~2 minutes)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import the repo.
4. Click **Deploy**.

That’s it. Vercel auto-detects Next.js and gives you a live public URL.

### Environment Variables (set in Vercel dashboard after deploy)

```
XAI_API_KEY=your_xai_key
ODDS_API_KEY=your_odds_api_key
```

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What’s Included

- Daily picks UI
- Demo Lite/Pro login
- Chat page (Pro)
- Odds → Grok pipeline (ready once keys are added)
- Performance tracking schema
