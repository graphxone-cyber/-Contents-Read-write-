# PR 4: Staging deploy pipeline & secrets

Scope:
- GitHub Actions deploy workflow (staging)
- Env secrets: NEXTAUTH_SECRET, DATABASE_URL, STRIPE_*, MUX_*, APP_URL
- Preview URLs on PRs; auto-migrate DB on deploy (safe)
- Protect main; require CI green to deploy

Deliverables:
- actions/workflows/deploy-staging.yml
- README: how to set repo/environment secrets
- Rollback notes
