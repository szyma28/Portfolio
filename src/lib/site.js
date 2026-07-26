const LOCAL_SITE_URL = 'http://localhost:3000';

function normaliseUrl(value) {
  if (!value) return LOCAL_SITE_URL;
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

export function getSiteUrl() {
  const configuredUrl =
    process.env.SITE_URL ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_URL;

  try {
    return new URL(normaliseUrl(configuredUrl));
  } catch {
    return new URL(LOCAL_SITE_URL);
  }
}
