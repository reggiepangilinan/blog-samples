/**
 * Reference Sample: Word-Boundary SEO Truncation & Client-Side QR PNG Export
 * Blog post: https://reggiepangilinan.com/blog/client-side-qr-sharing-and-smart-seo-metadata-nextjs
 *
 * Keeps page titles (60 chars), meta descriptions (155 chars), and social descriptions
 * (125 chars) from cutting off mid-word, and generates a downloadable QR code in-browser.
 */

export function truncateAtWord(text: string, maxLength: number): string {
  const clean = text.trim().replace(/\s+/g, ' ')
  if (clean.length <= maxLength) return clean

  const sliced = clean.slice(0, maxLength - 1)
  const lastSpace = sliced.lastIndexOf(' ')
  const boundary = lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced

  // Strip trailing punctuation so we never output "example,…" or "example.…"
  return `${boundary.replace(/[,.;:!?\-—]+$/, '')}…`
}

export async function generateQrDataUrl(url: string): Promise<string> {
  // Dynamically import `qrcode` only when the reader opens the QR modal
  const QRCode = (await import('qrcode')).default
  return QRCode.toDataURL(url, {
    width: 320,
    margin: 2,
    color: { dark: '#000000', light: '#ffffff' },
  })
}
