const value = process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL;

if (!value) {
  console.error('SITE_URL is required for a public deployment.');
  process.exit(1);
}

let siteUrl;

try {
  siteUrl = new URL(value);
} catch {
  console.error('SITE_URL must be a valid absolute URL, for example https://erykszymanski.com.');
  process.exit(1);
}

if (siteUrl.protocol !== 'https:') {
  console.error('SITE_URL must use HTTPS for a public deployment.');
  process.exit(1);
}

if (siteUrl.pathname !== '/' || siteUrl.search || siteUrl.hash) {
  console.error('SITE_URL must be an origin only, without a path, query or fragment.');
  process.exit(1);
}

if (['localhost', '127.0.0.1', '::1'].includes(siteUrl.hostname)) {
  console.error('SITE_URL must use the real public hostname.');
  process.exit(1);
}

console.log(`Deployment URL validated: ${siteUrl.origin}`);
