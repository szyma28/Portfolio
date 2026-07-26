export default function manifest() {
  return {
    name: 'Eryk Szymanski Portfolio',
    short_name: 'Eryk Portfolio',
    description:
      'The interactive macOS-inspired portfolio of software engineer Eryk Szymanski.',
    start_url: '/',
    display: 'standalone',
    background_color: '#11131a',
    theme_color: '#11131a',
    icons: [
      {
        src: '/assets/site-icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
