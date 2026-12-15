/**
 * Reference Sample: On-Demand ISR Revalidation Webhook (/api/revalidate)
 * Blog post: https://reggiepangilinan.com/blog/on-demand-isr-revalidation-contentful-webhooks-nextjs
 *
 * Validates the webhook secret with constant-time comparison, never logs raw secrets,
 * sanitizes incoming slugs, and cascades `revalidatePath()` across post, index, and SEO routes.
 */

import crypto from 'node:crypto'
import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'

const SAFE_SLUG_PATTERN = /^[a-zA-Z0-9\-_]+$/

function verifySecret(provided: string | null, expected: string | undefined): boolean {
  if (!provided || !expected) return false
  const a = Buffer.from(provided)
  const b = Buffer.from(expected)
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

export async function POST(request: Request) {
  const expected = process.env.REVALIDATION_SECRET
  if (!expected) {
    return NextResponse.json({ error: 'Revalidation secret not configured' }, { status: 500 })
  }

  const secret = request.headers.get('x-revalidate-secret')
  const body = (await request.json().catch(() => ({}))) as { slug?: string; contentType?: string }

  // Safe debug logging: never log the raw secret value
  console.info('Webhook received', { hasSecret: Boolean(secret), contentType: body.contentType })

  if (!verifySecret(secret, expected)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Sanitize slug and cascade invalidation across post, index, and SEO routes
  const cleanSlug = (body.slug ?? '').replace(/^\/+|\/+$/g, '')
  if (cleanSlug && SAFE_SLUG_PATTERN.test(cleanSlug)) {
    revalidatePath(`/blog/${cleanSlug}`)
    revalidatePath(`/blog/${cleanSlug}`, 'page')
  }

  revalidatePath('/blog')
  revalidatePath('/blog', 'layout')
  revalidatePath('/sitemap.xml')
  revalidatePath('/sitemap-isr.xml')
  revalidatePath('/robots.txt')

  return NextResponse.json({ revalidated: true, slug: cleanSlug || null })
}
