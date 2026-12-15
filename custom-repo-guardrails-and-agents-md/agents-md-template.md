# AGENTS.md (Sanitized Engineering Handbook Template)
# Blog post: https://reggiepangilinan.com/blog/custom-repo-guardrails-and-agents-md

## Architecture Overview
- Framework: Next.js App Router (TypeScript) + CSS Modules only
- CMS: Headless CMS powering `/blog` and `/blog/[slug]`
- Rendering boundaries:
  - Static (SSG): `/` and `/about`
  - Dynamic: `/blog` (instant visibility on publish)
  - 24h ISR + webhook revalidation: `/blog/[slug]`

## Repository Conventions
1. Component folder structure:
   `src/components/ComponentName/{ComponentName.tsx, ComponentName.module.css, index.tsx}`
2. Single source of truth:
   Never hardcode personal domain, email, or social URLs — import from `SITE_CONFIG`.
3. Zero-secret builds:
   Every build and CI check must pass without CMS or AI API credentials.
4. Security invariants:
   - Never log webhook secrets or API tokens in route handlers.
   - Pin all third-party GitHub Actions to full 40-char commit SHAs.
   - Set `persist-credentials: false` on every `actions/checkout` step.

## Required Verification Before Opening a PR
```bash
npm run lint
npm run type-check
npm run guards
npm test
npm run build
```
