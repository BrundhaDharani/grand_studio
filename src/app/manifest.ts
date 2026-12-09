import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Ponvizha Grand Studio',
    short_name: 'Grand Studio',
    icons: [
      {
        src: '/images/brand/favi icon.jpg',
        sizes: 'any',
        type: 'image/png',
      },
    ],
  };
}