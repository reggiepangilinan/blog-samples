/**
 * Reference Sample: Human-in-the-Loop Blog Autopilot State Machine
 * Blog post: https://reggiepangilinan.com/blog/automating-my-blog-workflow-github-actions-gemini
 *
 * Lifecycle:
 * 1. Scheduled workflow opens a GitHub Issue with 3 timely topic pitches.
 * 2. Owner replies to pick a topic (gated strictly by author_association === 'OWNER').
 * 3. Bot asks 3-5 focused "grilling" questions to capture first-person opinions & real examples.
 * 4. Once owner replies "draft", bot generates Markdown + hero poster on a feature branch & opens a PR.
 * 5. PR triggers a signed 1-click Contentful Draft Mode preview link for review before merge.
 */

export type AutopilotCommand = 'pick' | 'answer' | 'draft' | 'revise'

export function isAuthorizedOwner(actor: string, repoOwner: string, association: string): boolean {
  // Never trust arbitrary commenters on automation triggers
  return actor === repoOwner && association === 'OWNER'
}

export function routeIssueComment(commentBody: string): AutopilotCommand {
  const normalized = commentBody.trim().toLowerCase()
  if (normalized.startsWith('/revise')) return 'revise'
  if (normalized === 'draft' || normalized.includes('go ahead and draft')) return 'draft'
  if (/^(option|pick)?\s*[1-3]/.test(normalized)) return 'pick'
  return 'answer'
}
