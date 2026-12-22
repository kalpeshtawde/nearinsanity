import { useEffect, useState } from 'react';
import { CartoonPreview } from './pages/CartoonPreview';
import { BlogPage } from './pages/v2/blog';
import { findPost } from './pages/v2/blog-data';
import { HomeV2 } from './pages/v2/HomeV2';

/** Parse the current pathname into a storefront route key. */
function parseRouteFromPath(): string {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  // The redesigned storefront is now the main site.
  if (path === '/' || path === '/v2' || path === '/home-v2') return 'v2';
  if (path === '/gallery') return 'gallery';
  if (path === '/checkout') return 'checkout';
  if (path === '/pricing') return 'pricing';
  if (path === '/signin') return 'signin';
  if (path === '/contact') return 'contact';
  if (path === '/blog') return 'blog';
  if (path.startsWith('/blog/')) return path.slice(1); // 'blog/<slug>'
  if (path.startsWith('/packs/')) return path.slice(1); // 'packs/10'
  if (path === '/membership') return 'membership';
  return 'v2';
}

const TITLES: Record<string, string> = {
  home: 'Near Insanity — Digital Cartoons by Bob Johnson',
  gallery: 'The Gallery — Near Insanity Digital Cartoons',
  checkout: 'Checkout — Near Insanity Digital Cartoons',
  pricing: 'Pricing — Near Insanity Digital Cartoons',
  signin: 'Sign in — Near Insanity Digital Cartoons',
  contact: 'Contact — Near Insanity Digital Cartoons',
  packs: 'Cartoon Packs — Near Insanity Digital Cartoons',
  membership: 'Membership — Near Insanity Digital Cartoons',
  blog: 'The Notebook — Near Insanity Digital Cartoons',
  v2: 'Near Insanity — Cartoons that get noticed.',
};

export default function App() {
  const [route, setRoute] = useState<string>(() => parseRouteFromPath());

  // Keep the route in sync with back/forward navigation on clean paths.
  useEffect(() => {
    const onPop = () => setRoute(parseRouteFromPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Per-page titles (the storefront is indexed, unlike the old demo route).
  useEffect(() => {
    const post = route.startsWith('blog/') ? findPost(route.slice(5)) : undefined;
    if (post) {
      document.title = `${post.title} — Near Insanity Digital Cartoons`;
    } else {
      const key = route.startsWith('packs/') ? 'packs' : route;
      document.title = TITLES[key] ?? TITLES.home;
    }
    document.documentElement.lang = 'en';
  }, [route]);

  if (route === 'v2') return <HomeV2 />;
  if (route === 'blog' || route.startsWith('blog/')) {
    return <BlogPage route={route} />;
  }
  return <CartoonPreview route={route} />;
}
