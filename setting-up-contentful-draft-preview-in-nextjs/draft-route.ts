/**
 * Reference Sample: Next.js Draft Mode Entrypoint (/api/draft)
 * Blog post: https://reggiepangilinan.com/blog/setting-up-contentful-draft-preview-in-nextjs
 *
 * Highlights:
 * - Constant-time secret check using crypto.timingSafeEqual
 * - Partitioned SameSite=None cookie so Contentful Studio's iframe accepts the preview session
 * - Safe relative redirect validation (blocks open redirects like `//evil.com`)
 */

import crypto from 'crypto'
import { cookies, draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

function timingSafeMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided.trim())
  const b = Buffer.from(expected.trim())
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get('secret') ?? ''
  const slug = searchParams.get('slug') ?? ''

  const expectedSecret = process.env.CONTENTFUL_PREVIEW_SECRET ?? ''
  if (!expectedSecret || !timingSafeMatch(secret, expectedSecret)) {
    return new Response('Invalid preview secret', { status: 401 })
  }

  // Enable Next.js Draft Mode
  const draft = await draftMode()
  draft.enable()

  // Re-issue the bypass cookie with SameSite=None + Partitioned for Contentful's Studio iframe
  const cookieStore = await cookies()
  const bypassCookie = cookieStore.get('__prerender_bypass')
  if (bypassCookie) {
    cookieStore.set({
      name: '__prerender_bypass',
      value: bypassCookie.value,
      httpOnly: true,
      path: '/',
      secure: true,
      sameSite: 'none',
      partitioned: true,
    })
  }

  // Only allow safe slug redirects
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, '')
  redirect(safeSlug ? `/blog/${safeSlug}` : '/blog')
}
