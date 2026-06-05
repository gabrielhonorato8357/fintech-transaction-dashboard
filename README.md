# Fintech Transaction Dashboard

A focused Next.js 16 dashboard for monitoring fintech transaction activity, account liquidity, settlement health, and risk review queues.

## Features

- Transaction operations dashboard with balance, volume, chargeback, and review metrics
- Recent transactions table with status and risk indicators
- Weekly cash-flow visualization built with Tailwind CSS
- Account health panel for connected operating, settlement, and treasury accounts
- Risk queue for payment operations exceptions
- Next.js App Router, React 19, and TypeScript
- Tailwind CSS 4 styling
- NextAuth.js and MongoDB wiring from the original full-stack template
- TanStack Query, Zustand, Biome, Jest, and React Testing Library setup

## Scripts

```bash
npm run dev
npm run build
npm run type
npm run check
npm run test
```

## Environment

The original template includes Kakao OAuth and MongoDB support. Create `.env.local` if you want to use authentication or database-backed features.

```env
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
MONGODB_URI=
KAKAO_CLIENT_ID=
KAKAO_CLIENT_SECRET=
```

## Next Steps

- Replace mock transaction data with MongoDB records or a payments API
- Add transaction filters and search
- Connect review actions to server actions
- Add charting if you need richer analytics
