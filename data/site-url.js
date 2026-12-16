// Public URL of the deployed site, used for the canonical URL, Open Graph /
// Twitter images (link previews), robots.txt and the sitemap. These must be
// absolute URLs on the domain the site is actually served from, or link
// previews show no image.
//
// Resolution order:
//   1. NEXT_PUBLIC_SITE_URL — set this for a custom domain.
//   2. The URL your host provides at build time (Vercel, Netlify).
//   3. Local development.
const withProtocol = (host) => (host.startsWith("http") ? host : `https://${host}`);

function resolveSiteUrl() {
  const env = process.env;
  if (env.NEXT_PUBLIC_SITE_URL) return env.NEXT_PUBLIC_SITE_URL;
  // Vercel: the production domain for production builds, else this deployment's URL.
  if (env.VERCEL_ENV === "production" && env.VERCEL_PROJECT_PRODUCTION_URL)
    return withProtocol(env.VERCEL_PROJECT_PRODUCTION_URL);
  if (env.VERCEL_URL) return withProtocol(env.VERCEL_URL);
  // Netlify: the main site URL for production, else this deploy's URL.
  if (env.NETLIFY && env.CONTEXT === "production" && env.URL) return env.URL;
  if (env.NETLIFY && env.DEPLOY_PRIME_URL) return env.DEPLOY_PRIME_URL;
  return `http://localhost:${env.PORT || 3000}`;
}

export const SITE_URL = resolveSiteUrl().replace(/\/$/, "");
