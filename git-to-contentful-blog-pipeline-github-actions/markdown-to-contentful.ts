/**
 * Reference Sample: Markdown-to-Contentful Draft Sync Pipeline
 * Blog post: https://reggiepangilinan.com/blog/git-to-contentful-blog-pipeline-github-actions
 *
 * Core principles:
 * 1. Git is the source of truth for drafts (`drafts/<slug>/index.md` + `./images/*`).
 * 2. Local images are uploaded/reused in Contentful Media by deterministic filename (`<slug>--<file>`).
 * 3. Entries are upserted as UNPUBLISHED drafts so a human always clicks Publish in Contentful.
 * 4. Once published in Contentful, a cleanup step moves `drafts/<slug>/` -> `published/<slug>/`.
 */

export interface DraftFrontmatter {
  title: string
  subtitle?: string
  slug: string
  excerpt: string
  publishDate: string
  featuredImage?: string
  tags: string[]
}

export function deterministicAssetFilename(slug: string, localImagePath: string): string {
  const baseName = localImagePath.split('/').pop() ?? 'asset.png'
  // Deterministic naming prevents duplicate media uploads on re-runs
  return `${slug}--${baseName}`
}
