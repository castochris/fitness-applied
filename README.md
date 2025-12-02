# Fitness Applied (MVP)

Ready-to-deploy Next.js repo for the Fitness Applied magazine MVP.  
**Features**: Article page with model-card-like header, HR Zones tool, mock analytics, mock CMS.

## Local dev
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Deploy (Vercel)
1. Push to GitHub.
2. Import the repo into Vercel → Deploy.
3. No env vars required for this mock.

## Structure
- `/app/(magazine)/[slug]` — Article page
- `/app/tools/hr-zones` — Interactive tool
- `/lib/cms.ts` — Mock content
- `/lib/analytics.ts` — Console logger
- `/components/*` — UI
