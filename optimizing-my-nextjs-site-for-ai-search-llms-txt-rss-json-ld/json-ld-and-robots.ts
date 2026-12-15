/**
 * Reference Sample: Knowledge Graph JSON-LD & Explicit AI Crawler robots.txt
 * Blog post: https://reggiepangilinan.com/blog/optimizing-my-nextjs-site-for-ai-search-llms-txt-rss-json-ld
 *
 * Connects Person, WebSite, and BlogPosting entities cleanly and declares explicit
 * permissions for major AI search crawlers in `/robots.txt`.
 */

export function generatePersonJsonLd(site: {
  name: string
  url: string
  image: string
  sameAs: string[]
  knowsAbout: string[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: site.url,
    image: site.image,
    sameAs: site.sameAs,
    knowsAbout: site.knowsAbout,
  }
}

export function generateRobotsTxt(siteUrl: string): string {
  const aiBots = [
    'OAI-SearchBot',
    'GPTBot',
    'ChatGPT-User',
    'ClaudeBot',
    'PerplexityBot',
    'Google-Extended',
    'Applebot-Extended',
  ]

  const aiBlocks = aiBots
    .map((bot) => `User-agent: ${bot}\nAllow: /\nDisallow: /api\nDisallow: /debug`)
    .join('\n\n')

  return `User-agent: *
Allow: /
Disallow: /api
Disallow: /debug

${aiBlocks}

Sitemap: ${siteUrl}/sitemap.xml
# AI directory & RSS feed:
# ${siteUrl}/llms.txt
# ${siteUrl}/rss.xml`
}
