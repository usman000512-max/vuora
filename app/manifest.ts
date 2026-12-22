import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return { name: SITE.name, short_name: SITE.shortName, description: SITE.description, start_url: '/', display: 'browser', background_color: '#EFECFA', theme_color: '#EFECFA', icons: [{ src: '/logo.png', sizes: '512x512', type: 'image/png' }] };
}
