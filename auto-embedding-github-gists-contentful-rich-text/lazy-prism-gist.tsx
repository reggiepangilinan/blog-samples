/**
 * Reference Sample: Lazy-Loading PrismJS One Grammar at a Time
 * Blog post: https://reggiepangilinan.com/blog/auto-embedding-github-gists-contentful-rich-text
 *
 * Dynamically imports `prismjs` and only the requested language grammar on the client
 * so non-code blog posts ship 0 KB of syntax-highlighting JavaScript.
 */

const GRAMMAR_LOADERS: Record<string, () => Promise<unknown>> = {
  typescript: async () => {
    await import('prismjs/components/prism-javascript')
    await import('prismjs/components/prism-typescript')
  },
  python: () => import('prismjs/components/prism-python'),
  csharp: () => import('prismjs/components/prism-csharp'),
  bash: () => import('prismjs/components/prism-bash'),
}

export async function highlightCodeLazily(rawCode: string, language: string): Promise<string | null> {
  try {
    const Prism = (await import('prismjs')).default
    const normalized = language.toLowerCase()

    if (GRAMMAR_LOADERS[normalized]) {
      await GRAMMAR_LOADERS[normalized]()
    }

    const grammar = Prism.languages[normalized]
    if (!grammar) {
      // Return null so the React component falls back to escaped plain text: <code>{rawCode}</code>
      return null
    }

    return Prism.highlight(rawCode, grammar, normalized)
  } catch {
    return null
  }
}
