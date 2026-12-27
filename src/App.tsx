import { useEffect, useState } from 'react';
import { CartoonPreview } from './pages/CartoonPreview';
import { BlogPage } from './pages/v2/blog';
import { applySeo } from './pages/v2/seo';
import { HomeV2 } from './pages/v2/HomeV2';
import { LegalPage } from './pages/v2/legal';
import { AuthProvider } from './pages/auth';
import { SelectionProvider } from './pages/selection';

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
  if (path === '/privacy') return 'privacy';
  if (path.startsWith('/blog/')) return path.slice(1); // 'blog/<slug>'
  if (path.startsWith('/packs/')) return path.slice(1); // 'packs/10'
  if (path === '/membership') return 'membership';
  return 'v2';
}



export default function App() {
  const [route, setRoute] = useState<string>(() => parseRouteFromPath());

  // Keep the route in sync with back/forward navigation on clean paths.
  useEffect(() => {
    const onPop = () => setRoute(parseRouteFromPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Route-aware title, description, canonical, social cards and JSON-LD.
  useEffect(() => {
    applySeo(route);
    document.documentElement.lang = 'en';
  }, [route]);

  return (
    <AuthProvider>
      <SelectionProvider>
        {route === 'v2' ? (
          <HomeV2 />
        ) : route === 'blog' || route.startsWith('blog/') ? (
          <BlogPage route={route} />
        ) : route === 'privacy' ? (
          <LegalPage />
        ) : (
          <CartoonPreview route={route} />
        )}
      </SelectionProvider>
    </AuthProvider>
  );
}
