/**
 * Reference Sample: Live RSS 2.0 Feed Route (/rss.xml)
 * Blog post: https://reggiepangilinan.com/blog/optimizing-my-nextjs-site-for-ai-search-llms-txt-rss-json-ld
 *
 * Generates valid RSS 2.0 XML with an Atom self-link, publish dates, excerpts,
 * and category tags so AI pipelines and feed readers spot new posts fast.
 */

export const dynamic = 'force-dynamic'

interface Post {
  slug: string
  title: string
  excerpt: string
  publishDate: string
  tags?: string[]
}

const escapeXml = (str: string) =>
  str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function buildRssFeedXml(siteUrl: string, siteName: string, posts: Post[]): string {
  const items = posts
    .map((post) => {
      const url = `${siteUrl}/blog/${post.slug}`
      const categories = (post.tags ?? [])
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join('\n')

      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${new Date(post.publishDate).toUTCString()}</pubDate>
      <description>${escapeXml(post.excerpt)}</description>
${categories}
    </item>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteName)}</title>
    <link>${escapeXml(siteUrl)}</link>
    <atom:link href="${escapeXml(siteUrl)}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`
}

// Serve with: Content-Type: application/rss+xml; charset=utf-8
// Cache-Control: public, s-maxage=300, stale-while-revalidate=600
