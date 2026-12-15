/**
 * Reference Sample: Dynamic Sitemap Route (/sitemap.xml)
 * Blog post: https://reggiepangilinan.com/blog/auditing-and-fixing-nextjs-sitemap-seo-bugs
 *
 * Fixes three silent Next.js sitemap bugs:
 * 1. `force-dynamic` + short edge cache (`s-maxage=60`) so new posts appear within 60s
 * 2. Explicit `limit = 1000` to avoid a hidden 10-post default cap
 * 3. `getPostLastMod()` comparing publishDate vs. CMS `updatedAt` + XML escaping
 */

export const dynamic = 'force-dynamic'

interface SitemapPost {
  slug: string
  publishDate: string
  updatedAt?: string
}

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

function getPostLastMod(post: SitemapPost): string {
  const published = new Date(post.publishDate).getTime()
  const updated = post.updatedAt ? new Date(post.updatedAt).getTime() : 0
  return new Date(Math.max(published, updated)).toISOString()
}

export function buildSitemapXml(siteUrl: string, posts: SitemapPost[]): string {
  // Fetch with getBlogPosts(1000, 0) instead of default limit=10
  const latestBlogMod = posts.reduce(
    (latest, post) => (getPostLastMod(post) > latest ? getPostLastMod(post) : latest),
    new Date().toISOString()
  )

  const postEntries = posts
    .map(
      (post) => `  <url>
    <loc>${escapeXml(`${siteUrl}/blog/${post.slug}`)}</loc>
    <lastmod>${getPostLastMod(post)}</lastmod>
  </url>`
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${escapeXml(`${siteUrl}/blog`)}</loc>
    <lastmod>${latestBlogMod}</lastmod>
  </url>
${postEntries}
</urlset>`
}

// Serve with: Cache-Control: public, max-age=0, s-maxage=60, stale-while-revalidate=300
