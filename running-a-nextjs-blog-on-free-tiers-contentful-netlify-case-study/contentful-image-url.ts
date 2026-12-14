/**
 * Reference Sample: Zero-Cost Image Optimization via Contentful Images API
 * Blog post: https://reggiepangilinan.com/blog/running-a-nextjs-blog-on-free-tiers-contentful-netlify-case-study
 *
 * Appends `fm=webp`, `q=80`, and responsive widths directly to Contentful CDN URLs
 * so you avoid burning serverless image-optimization quotas.
 */

export function optimizeContentfulImage(rawUrl: string, width = 1200, quality = 80): string {
  const url = rawUrl.startsWith('//') ? `https:${rawUrl}` : rawUrl
  const separator = url.includes('?') ? '&' : '?'
  return `${url}${separator}w=${width}&q=${quality}&fm=webp`
}
