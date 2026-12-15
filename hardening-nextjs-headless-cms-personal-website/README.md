# Hardening a Personal Next.js & Headless CMS Website

Commented reference snippets for [Hardening a Personal Next.js & Headless CMS Website](https://reggiepangilinan.com/blog/hardening-nextjs-headless-cms-personal-website):

- `security-headers-and-rate-limit.ts` — Production CSP (`frame-ancestors`), HSTS, and spoof-resistant client IP rate limiting.
- `safe-webhook-and-jsonld.ts` — Constant-time webhook secret verification (`crypto.timingSafeEqual`), safe JSON-LD `<` escaping, and strict URL protocol allowlisting.
