/**
 * Reference Sample: Hybrid SSG + ISR Rendering Strategy
 * Blog post: https://reggiepangilinan.com/blog/how-i-built-my-personal-website
 *
 * Static portfolio pages compile at build time, while CMS-backed blog pages use
 * 24-hour ISR paired with on-demand Contentful webhook revalidation.
 */

export const RENDERING_STRATEGY = {
  staticRoutes: ['/', '/about'],
  isrRoutes: ['/blog', '/blog/page/[page]', '/blog/[slug]', '/sitemap-isr.xml'],
  defaultRevalidateSeconds: 86400, // 24 hours
  onDemandWebhook: 'POST /api/revalidate',
} as const
