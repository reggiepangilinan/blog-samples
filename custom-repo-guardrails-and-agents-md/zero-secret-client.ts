/**
 * Reference Sample: Zero-Secret Graceful CMS Client Fallback
 * Blog post: https://reggiepangilinan.com/blog/custom-repo-guardrails-and-agents-md
 *
 * Allows local development and GitHub Actions CI (`lint`, `type-check`, `guards`,
 * and `next build`) to succeed without requiring Contentful credentials.
 */

export interface BlogPostSummary {
  slug: string
  title: string
  publishDate: string
  tags: string[]
}

interface CmsClient {
  getEntries(query: Record<string, unknown>): Promise<{ items: BlogPostSummary[]; total: number }>
}

function createCmsClient(): CmsClient | null {
  const space = process.env.CONTENTFUL_SPACE_ID
  const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN

  if (!space || !accessToken) {
    // Graceful fallback: return null instead of throwing at import/build time
    return null
  }

  return initContentfulDeliveryClient({ space, accessToken })
}

const client = createCmsClient()

export async function getBlogPosts(limit = 10, skip = 0) {
  if (!client) {
    // CI and zero-secret local builds render cleanly with an empty catalog
    return { items: [] as BlogPostSummary[], total: 0 }
  }

  return client.getEntries({
    content_type: 'blogPost',
    order: ['-fields.publishDate', '-sys.createdAt'],
    limit,
    skip,
  })
}

declare function initContentfulDeliveryClient(config: {
  space: string
  accessToken: string
}): CmsClient
