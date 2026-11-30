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
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
    shortcuts: [{ name: 'Add a transaction', short_name: 'Add', url: '/add' }],
  };
}
