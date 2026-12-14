/**
 * Reference Sample: Allowing Contentful Studio Preview via CSP frame-ancestors
 * Blog post: https://reggiepangilinan.com/blog/setting-up-contentful-draft-preview-in-nextjs
 *
 * Avoid legacy `X-Frame-Options: DENY` when embedding previews in Contentful Studio;
 * use modern `Content-Security-Policy: frame-ancestors` instead.
 */

export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "frame-ancestors 'self' https://app.contentful.com",
].join('; ')
