/**
 * Reference Sample: Documentation Reference & Orphan Checker
 * Blog post: https://reggiepangilinan.com/blog/custom-repo-guardrails-and-agents-md
 *
 * Runs as part of `npm run guards` to guarantee every Markdown guide under `docs/`
 * is indexed in `docs/README.md` with zero broken relative links or orphaned files.
 */

import fs from 'node:fs'
import path from 'node:path'

const DOCS_DIR = path.resolve(process.cwd(), 'docs')
const DOCS_INDEX = path.join(DOCS_DIR, 'README.md')

function walkMarkdownFiles(dir: string, baseDir = dir): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const results: string[] = []

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkMarkdownFiles(fullPath, baseDir))
    } else if (entry.name.endsWith('.md') && entry.name !== 'README.md') {
      results.push(path.relative(baseDir, fullPath).replace(/\\/g, '/'))
    }
  }
  return results
}

export function checkDocReferences(): { brokenLinks: string[]; orphanedFiles: string[] } {
  const readmeContent = fs.readFileSync(DOCS_INDEX, 'utf8')
  const allDocs = walkMarkdownFiles(DOCS_DIR)

  // Extract relative Markdown links like [Guide](./guides/SETUP.md)
  const linkedPaths = new Set<string>()
  const brokenLinks: string[] = []

  for (const match of readmeContent.matchAll(/\]\(\.\/([^)#]+?\.md)(?:#[^)]+)?\)/g)) {
    const relativeTarget = match[1]
    linkedPaths.add(relativeTarget)
    if (!fs.existsSync(path.join(DOCS_DIR, relativeTarget))) {
      brokenLinks.push(relativeTarget)
    }
  }

  const orphanedFiles = allDocs.filter((file) => !linkedPaths.has(file))
  return { brokenLinks, orphanedFiles }
}
