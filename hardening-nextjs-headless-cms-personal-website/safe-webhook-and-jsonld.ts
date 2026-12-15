/**
 * Reference Sample: Constant-Time Secret Checks, Safe JSON-LD & URL Allowlisting
 * Blog post: https://reggiepangilinan.com/blog/hardening-nextjs-headless-cms-personal-website
 *
 * Closes three classic edge-case vulnerabilities on Next.js + headless CMS sites:
 * timing attacks on webhook secrets, `</script>` breakout in JSON-LD, and `javascript:` links.
 */

import crypto from 'node:crypto'

export function timingSafeSecretMatch(provided: string | null, expected: string | undefined): boolean {
  if (!provided || !expected) return false
  const a = Buffer.from(provided)
  const b = Buffer.from(expected)
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

export function serializeJsonLdSafely(data: unknown): string {
  // Escape `<` so untrusted text containing `</script>` can never break out of JSON-LD
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export function isSafeHref(rawHref: string): boolean {
  const trimmed = rawHref.trim()
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) return true

  try {
    const parsed = new URL(trimmed)
    return ['http:', 'https:', 'mailto:'].includes(parsed.protocol)
  } catch {
    return false
  }
}
