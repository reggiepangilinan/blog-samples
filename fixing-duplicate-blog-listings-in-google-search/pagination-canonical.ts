/**
 * Reference Sample: Preventing /blog vs /blog/page/1 Duplicate Indexing
 * Blog post: https://reggiepangilinan.com/blog/fixing-duplicate-blog-listings-in-google-search
 *
 * Redirects `/blog/page/1` permanently to `/blog` and sets unique canonical + title
 * metadata for every subsequent page (`/blog/page/2`, `/blog/page/3`, ...).
 */

export function getBlogPageMetadata(siteUrl: string, pageNumber: number) {
  const isFirstPage = pageNumber <= 1
  const canonical = isFirstPage ? `${siteUrl}/blog` : `${siteUrl}/blog/page/${pageNumber}`
  const title = isFirstPage ? 'Blog' : `Blog — Page ${pageNumber}`

  return {
    title,
    alternates: { canonical },
  }
}
