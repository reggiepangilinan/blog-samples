/**
 * Reference Sample: On-Demand ISR Revalidation Webhook (/api/revalidate)
 * Blog post: https://reggiepangilinan.com/blog/on-demand-isr-revalidation-contentful-webhooks-nextjs
 *
 * Combines 24-hour fallback ISR (`export const revalidate = 86400`) with instant
 * webhook-triggered cache invalidation on Contentful publish/unpublish events.
 */

import crypto from 'crypto'
import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'

function verifyWebhookSecret(provided: string | null, expected: string | undefined): boolean {
  if (!provided || !expected) return false
  const a = Buffer.from(provided)
  const b = Buffer.from(expected)
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

export async function POST(request: Request) {
  const secret = request.headers.get('x-revalidate-secret')
  if (!verifyWebhookSecret(secret, process.env.CONTENTFUL_REVALIDATE_SECRET)) {
    // Never log incoming secrets or tokens
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = (await request.json().catch(() => ({}))) as { slug?: string }

  // Revalidate blog listing, sitemap, and the specific article page
  revalidatePath('/blog')
  revalidatePath('/sitemap-isr.xml')
  if (body.slug) {
    revalidatePath(`/blog/${body.slug}`)
  }

  return NextResponse.json({ revalidated: true, slug: body.slug ?? null })
}
