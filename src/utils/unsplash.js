// src/utils/unsplash.js
// Homepage hero image
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1589998059171-988d887df646?w=1200&auto=format&fit=crop';

// Handwashing step images
const stepImages = [
  'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1584382297126-8f3c4dcae5b6?w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1582719478178-70a2f1b5ec20?w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1595211765776-4595e6a5c7a1?w=1200&auto=format&fit=crop',
  // step 6 – thumb wash (vector fallback safe)
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="100%" height="100%" fill="%23f8fafc"/><text x="50%" y="50%" font-size="42" text-anchor="middle" fill="%23005599">Thumb wash</text></svg>',
  'https://images.unsplash.com/photo-1543163521-1bf539c55f0b?w=1200&auto=format&fit=crop',
];

// 🧺  Food-storage images (3 pics for glass, steel, plastic)
const foodStorageImages = [
  // 0 → Steel
  'https://images.unsplash.com/photo-1600180758890-6b94519a5c8b?w=800&auto=format&fit=crop',
  // 1 → Glass
  'https://images.unsplash.com/photo-1600788907416-47c9f1d5b657?w=800&auto=format&fit=crop',
  // 2 → Plastic
  'https://images.unsplash.com/photo-1603046891784-243bdbf44071?w=800&auto=format&fit=crop',
];

// Generic fallback
const FALLBACK =
  'https://images.unsplash.com/photo-1587502536263-3b9dfc1a1f5b?w=600&auto=format&fit=crop';

export function unsplashList(queries = []) {
  const q = queries.map((s) => s.toLowerCase());
  if (q.length === 7) return stepImages;
  if (q.some((x) => x.includes('food') || x.includes('storage') || x.includes('container')))
    return foodStorageImages;
  return [FALLBACK];
}
