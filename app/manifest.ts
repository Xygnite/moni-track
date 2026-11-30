import type { MetadataRoute } from 'next';

// Lets phones install the app, so quick-add is one tap from the home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Moni Track',
    short_name: 'Moni',
    description: 'A cute money tracker',
    start_url: '/',
    display: 'standalone',
    background_color: '#fff6ef',
    theme_color: '#fff6ef',
    // PNGs for Android's home-screen icon; the SVG stays for browsers that take it.
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
    shortcuts: [{ name: 'Add a transaction', short_name: 'Add', url: '/add' }],
  };
}
