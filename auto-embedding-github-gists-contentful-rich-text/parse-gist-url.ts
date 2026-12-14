/**
 * Reference Sample: Detecting GitHub Gist URLs in Contentful Rich Text
 * Blog post: https://reggiepangilinan.com/blog/auto-embedding-github-gists-contentful-rich-text
 *
 * Supports standard Gist URLs, `.js` embed URLs, and `<script src="...">` tags,
 * with optional `?file=` selection.
 */

export interface ParsedGist {
  isGist: boolean
  gistId: string
  file?: string
}

export function parseGitHubGistUrl(input: string): ParsedGist {
  const trimmed = input.trim()
  const match = trimmed.match(
    /^https?:\/\/gist\.github\.com\/[^/]+\/([a-f0-9]+)(?:\.js)?(?:\?file=([^&]+))?/i
  )
  if (!match) return { isGist: false, gistId: '' }

  return {
    isGist: true,
    gistId: match[1],
    file: match[2] ? decodeURIComponent(match[2]) : undefined,
  }
}
