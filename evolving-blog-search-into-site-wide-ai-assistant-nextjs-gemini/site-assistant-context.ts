/**
 * Reference Sample: Unified Context Builder for a Site-Wide AI Assistant
 * Blog post: https://reggiepangilinan.com/blog/evolving-blog-search-into-site-wide-ai-assistant-nextjs-gemini
 *
 * Combines:
 * - Static portfolio/profile facts (bio, experience, links)
 * - Dynamic CMS blog posts
 * into a single grounded prompt so visitors can ask about both your career and your articles.
 */

export interface SiteKnowledgeItem {
  kind: 'profile' | 'blog'
  title: string
  url: string
  summary: string
}

export function buildGroundedPrompt(question: string, items: SiteKnowledgeItem[]): string {
  const context = items
    .map((item, i) => `[${i + 1}] (${item.kind}) ${item.title} — ${item.url}\n${item.summary}`)
    .join('\n\n')

  return [
    'Answer the visitor question using ONLY the provided site context.',
    'Cite matching URLs inline. If the context does not contain the answer, say so honestly.',
    '',
    'CONTEXT:',
    context,
    '',
    `QUESTION: ${question}`,
  ].join('\n')
}
