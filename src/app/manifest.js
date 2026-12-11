export default function manifest() {
  return {
    name: 'OXAVYN Software Company',
    short_name: 'OXAVYN',
    description:
      'OXAVYN Software Company is a custom software and AI integration company offering website development, mobile apps, AI solutions, SaaS platforms, and third-party API integrations.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0f172a',
    icons: [
      {
        src: '/icon-48x48.png',
        sizes: '48x48',
        type: 'image/png',
      },
      {
        src: '/icon-96x96.png',
        sizes: '96x96',
        type: 'image/png',
      },
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
