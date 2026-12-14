/**
 * Reference Sample: Grounded AI Blog Search with Gemini
 * Blog post: https://reggiepangilinan.com/blog/adding-ai-powered-blog-search-with-google-gemini-nextjs
 *
 * Key ideas:
 * 1. Convert Contentful Rich Text into clean plain-text excerpts at request/cache time.
 * 2. Score posts locally (keyword/tag overlap) to pick top candidates before calling the LLM.
 * 3. Instruct Gemini to answer ONLY from the supplied post snippets and return matching slugs.
 */

export interface SearchablePost {
  slug: string
  title: string
  excerpt: string
  tags: string[]
  plainText: string
}

export function rankCandidatePosts(query: string, posts: SearchablePost[], limit = 5): SearchablePost[] {
  const terms = query.toLowerCase().split(/\s+/).filter((t) => t.length > 2)
  return posts
    .map((post) => {
      const haystack = `${post.title} ${post.tags.join(' ')} ${post.excerpt} ${post.plainText}`.toLowerCase()
      const score = terms.reduce((acc, term) => acc + (haystack.includes(term) ? 1 : 0), 0)
      return { post, score }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.post)
}
