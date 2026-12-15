/**
 * Reference Sample: Explicit Canonical URLs on Paginated Blog Routes
 * Blog post: https://reggiepangilinan.com/blog/auditing-and-fixing-nextjs-sitemap-seo-bugs
 *
 * Ensures `/blog/page/[page]` declares its exact canonical URL alongside its
 * robots indexing rule so paginated pages never inherit a stale parent canonical.
 */

import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>
}): Promise<Metadata> {
  const { page } = await params
  const pageNumber = Number.parseInt(page, 10) || 1
  const siteUrl = 'https://reggiepangilinan.com'

  return {
    title: `Blog — Page ${pageNumber}`,
    alternates: {
      canonical: `${siteUrl}/blog/page/${pageNumber}`,
    },
    robots: pageNumber > 3 ? 'noindex, follow' : 'index, follow',
  }
}
