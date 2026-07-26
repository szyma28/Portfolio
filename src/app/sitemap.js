import { getSiteUrl } from '@/lib/site';

export default function sitemap() {
  return [
    {
      url: getSiteUrl().toString(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
