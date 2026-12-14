/**
 * Reference Sample: Preview-Aware Open Graph Asset Base URL
 * Blog post: https://reggiepangilinan.com/blog/client-side-qr-sharing-and-smart-seo-metadata-nextjs
 *
 * Ensures Netlify PR deploy previews resolve OG images against `DEPLOY_PRIME_URL`
 * while production always uses the canonical site domain.
 */

export function getMetadataAssetBaseUrl(canonicalSiteUrl: string): string {
  const isDeployPreview =
    process.env.CONTEXT === 'deploy-preview' || process.env.CONTEXT === 'branch-deploy'

  if (isDeployPreview && process.env.DEPLOY_PRIME_URL) {
    return process.env.DEPLOY_PRIME_URL.replace(/\/$/, '')
  }

  return canonicalSiteUrl.replace(/\/$/, '')
}
