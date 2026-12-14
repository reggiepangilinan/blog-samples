/**
 * Reference Sample: Idempotent Blog-to-Social Syndication Loop
 * Blog post: https://reggiepangilinan.com/blog/automated-social-syndication-workflow
 *
 * Illustrates the core pipeline:
 * 1. Fetch recently published posts from the CMS / blog index.
 * 2. Check a Git-committed JSON ledger so each post is syndicated at most once per channel.
 * 3. Generate platform-tailored captions (LinkedIn, X, Threads, Instagram) with hashtags.
 * 4. Queue posts via Buffer's GraphQL API and commit the updated ledger back to Git.
 */

export interface LedgerEntry {
  slug: string
  publishedAt: string
  channels: Record<string, { status: 'queued' | 'skipped'; queuedAt: string }>
}

export async function runSyndication(
  fetchPublishedPosts: () => Promise<Array<{ slug: string; title: string; url: string; heroUrl?: string }>>,
  loadLedger: () => Promise<Record<string, LedgerEntry>>,
  saveLedger: (ledger: Record<string, LedgerEntry>) => Promise<void>,
  generateCaption: (post: { title: string; url: string }, channel: string) => Promise<string>,
  queueInBuffer: (channelId: string, text: string, imageUrl?: string) => Promise<void>,
  channels: Array<{ name: string; bufferChannelId: string }>
) {
  const posts = await fetchPublishedPosts()
  const ledger = await loadLedger()

  for (const post of posts) {
    const entry = ledger[post.slug] ?? {
      slug: post.slug,
      publishedAt: new Date().toISOString(),
      channels: {},
    }

    for (const channel of channels) {
      // Idempotency check: never double-post to the same channel
      if (entry.channels[channel.name]?.status === 'queued') continue

      const caption = await generateCaption(post, channel.name)
      await queueInBuffer(channel.bufferChannelId, caption, post.heroUrl)

      entry.channels[channel.name] = {
        status: 'queued',
        queuedAt: new Date().toISOString(),
      }
    }

    ledger[post.slug] = entry
  }

  await saveLedger(ledger)
}
