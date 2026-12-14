/**
 * Reference Sample: Tag-Driven Related Posts Ranking
 * Blog post: https://reggiepangilinan.com/blog/building-a-tag-driven-related-posts-component-in-nextjs
 *
 * Scores candidate posts by shared tag overlap, breaking ties by newest publishDate.
 */

export interface BlogSummary {
  slug: string
  title: string
  publishDate: string
  tags: string[]
}

export function getRelatedPosts(
  current: BlogSummary,
  allPosts: BlogSummary[],
  limit = 3
): BlogSummary[] {
  const currentTags = new Set(current.tags.map((t) => t.toLowerCase()))

  return allPosts
    .filter((post) => post.slug !== current.slug)
    .map((post) => {
      const overlap = post.tags.filter((t) => currentTags.has(t.toLowerCase())).length
      return { post, overlap }
    })
    .filter((item) => item.overlap > 0)
    .sort((a, b) => {
      if (b.overlap !== a.overlap) return b.overlap - a.overlap
      return b.post.publishDate.localeCompare(a.post.publishDate)
    })
    .slice(0, limit)
    .map((item) => item.post)
}
