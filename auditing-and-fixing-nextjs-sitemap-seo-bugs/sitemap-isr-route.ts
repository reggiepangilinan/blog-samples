/**
 * Reference Sample: Dynamic ISR Sitemap Route (/sitemap-isr.xml)
 * Blog post: https://reggiepangilinan.com/blog/auditing-and-fixing-nextjs-sitemap-seo-bugs
 *
 * Separates infrequently changing static pages from CMS-backed blog posts so
 * on-demand Contentful revalidation refreshes the blog sitemap cleanly.
 */

export const revalidate = 86400 // 24-hour fallback ISR

export function buildSitemapXml(
  siteUrl: string,
  posts: Array<{ slug: string; publishDate: string }>
): string {
  const urls = posts
    .map(
      (post) => `  <url>
    <loc>${siteUrl}/blog/${post.slug}</loc>
    <lastmod>${new Date(post.publishDate).toISOString().slice(0, 10)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`
}
