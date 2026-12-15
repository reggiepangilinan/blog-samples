/**
 * Reference Sample: Production Security Headers & Spoof-Resistant Client IP Lookup
 * Blog post: https://reggiepangilinan.com/blog/hardening-nextjs-headless-cms-personal-website
 *
 * Builds a strict Content-Security-Policy (without `unsafe-eval` in production),
 * allows only Contentful Studio in `frame-ancestors`, and reads platform-verified
 * client IP headers first before falling back to X-Forwarded-For locally.
 */

export function buildSecurityHeaders(isProd: boolean): Record<string, string> {
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isProd ? '' : " 'unsafe-eval'"}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https://images.ctfassets.net https://avatars.githubusercontent.com",
    "connect-src 'self' https://api.github.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self' https://app.contentful.com",
    ...(isProd ? ['upgrade-insecure-requests'] : []),
  ].join('; ')

  return {
    'Content-Security-Policy': csp,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    ...(isProd ? { 'Strict-Transport-Security': 'max-age=31536000; includeSubDomains' } : {}),
  }
}

export function getTrustedClientIp(headers: Headers): string {
  // Prefer edge-injected headers that clients cannot spoof
  const platformIp =
    headers.get('x-nf-client-connection-ip') ?? headers.get('cf-connecting-ip')
  if (platformIp) return platformIp.trim()

  // Local dev fallback only
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return forwarded || headers.get('x-real-ip') || '127.0.0.1'
}
