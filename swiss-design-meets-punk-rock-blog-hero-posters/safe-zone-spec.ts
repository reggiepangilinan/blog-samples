/**
 * Reference Sample: 1200x1200 Square Hero Poster Safe-Zone Spec
 * Blog post: https://reggiepangilinan.com/blog/swiss-design-meets-punk-rock-blog-hero-posters
 *
 * Keeping the primary headline and subhead inside the middle ~60% height ensures
 * zero clipped typography across 1:1 social feeds, 16:9 blog cards, and 1.91:1 OG cards.
 */

export const HERO_POSTER_SPEC = {
  canvas: { width: 1200, height: 1200, aspectRatio: '1:1' },
  safeZone: {
    topPx: 240,    // Top 20% reserved for visual chrome / breathing room
    bottomPx: 960, // Bottom 20% reserved for colophon URL + scannable QR code
    usableHeightPx: 720,
  },
  cards: {
    socialSquare: '1:1',
    blogCard: '16:9',
    openGraph: '1.91:1',
  },
} as const
