/**
 * Reference Sample: Centralized Config Guard Pattern
 * Blog post: https://reggiepangilinan.com/blog/custom-repo-guardrails-and-agents-md
 *
 * Scans source files during CI (`npm run guards`) to flag hardcoded domains, emails,
 * or social URLs that should be imported from a single `SITE_CONFIG` module.
 */

export interface GuardRule {
  name: string
  patterns: string[]
  suggestion: string
}

export function scanFileContent(filePath: string, content: string, rules: GuardRule[]) {
  const violations: Array<{ file: string; line: number; rule: string; suggestion: string }> = []
  const lines = content.split(/\r?\n/)

  lines.forEach((line, idx) => {
    for (const rule of rules) {
      if (rule.patterns.some((p) => line.includes(p))) {
        violations.push({
          file: filePath,
          line: idx + 1,
          rule: rule.name,
          suggestion: rule.suggestion,
        })
      }
    }
  })

  return violations
}
