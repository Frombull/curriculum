import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { 'pt-BR': `${SITE_URL}/pt`, 'en-US': `${SITE_URL}/en` };

  return Object.values(languages).map((url) => ({
    url,
    alternates: { languages },
  }));
}
