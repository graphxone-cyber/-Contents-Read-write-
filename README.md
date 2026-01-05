# Star Recruiter (MVP Scaffold)

Stack: Next.js, NextAuth, Stripe, Mux.

Setup
1) Copy .env.example to .env.local and set keys.
2) npm install
3) npm run dev

Required env:
- NEXTAUTH_SECRET
- DATABASE_URL
- STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET
- MUX_TOKEN_ID, MUX_TOKEN_SECRET, MUX_WEBHOOK_SECRET

API Endpoints scaffolded:
- POST /api/mux/create-upload
- POST /api/webhooks/mux
- POST /api/webhooks/stripe
- GET  /api/videos/[id]/playback-token
- GET  /api/videos/[id]/download-offer
- POST /api/videos/[id]/start-download
