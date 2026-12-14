/**
 * Reference Sample: Serving /llms.txt in Next.js App Router
 * Blog post: https://reggiepangilinan.com/blog/optimizing-my-nextjs-site-for-ai-search-llms-txt-rss-json-ld
 *
 * Provides AI crawlers and assistants with a concise, Markdown-formatted index
 * of your site, bio, and published articles.
 */

export function renderLlmsTxt(
  siteName: string,
  siteUrl: string,
  posts: Array<{ title: string; slug: string; excerpt: string }>
): string {
  const postLines = posts
    .map((p) => `- [${p.title}](${siteUrl}/blog/${p.slug}): ${p.excerpt}`)
    .join('\n')

  return `# ${siteName}

> Personal portfolio and engineering blog.

## Key Pages
- [Home](${siteUrl}/)
- [About](${siteUrl}/about)
- [Blog](${siteUrl}/blog)
- [RSS Feed](${siteUrl}/rss.xml)

## Articles
${postLines}
`
}
