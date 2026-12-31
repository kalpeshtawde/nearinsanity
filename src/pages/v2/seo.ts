import { OFFERS } from '../cartoon-data';
import { findPost } from './blog-data';

const SITE = 'https://nearinsanity.com';
const OG_IMAGE = `${SITE}/og-image.png`;

type MetaKey = 'name' | 'property';

function setMeta(key: MetaKey, name: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${key}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(key, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = url;
}

function setJsonLd(data: Record<string, unknown>) {
  const id = 'seo-jsonld';
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.id = id;
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

interface PageSeo {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: 'website' | 'article';
  schema: Record<string, unknown>;
}

function seoForRoute(route: string): PageSeo {
  const post = route.startsWith('blog/') ? findPost(route.slice(5)) : undefined;

  if (post) {
    const path = `/blog/${post.slug}`;
    const url = `${SITE}${path}`;
    return {
      title: `${post.title} — Near Insanity`,
      description: post.blurb,
      path,
      type: 'article',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.blurb,
        datePublished: post.dateTime,
        dateModified: post.dateTime,
        author: { '@type': 'Person', name: 'Bob Johnson' },
        publisher: {
          '@type': 'Organization',
          name: 'Near Insanity',
          logo: { '@type': 'ImageObject', url: `${SITE}/favicon.svg` },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        image: OG_IMAGE,
      },
    };
  }

  const offer = OFFERS.find((item) => item.key === route);

  if (offer) {
    const path = `/${offer.key}`;
    return {
      title: `${offer.offerName} — Near Insanity`,
      description: `${offer.blurb} Commercial license included.`,
      path,
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: offer.offerName,
        description: offer.blurb,
        brand: { '@type': 'Brand', name: 'Near Insanity' },
        url: `${SITE}${path}`,
        image: OG_IMAGE,
      },
    };
  }

  if (route === 'gallery') {
    return {
      title: 'Cartoon Gallery — Near Insanity',
      description:
        'Browse the full Near Insanity cartoon catalog: workplace, political, absurd, everyday, and more. Full panels, captions intact.',
      path: '/gallery',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Cartoon Gallery — Near Insanity',
        url: `${SITE}/gallery`,
        description:
          'The full Near Insanity cartoon catalog: workplace, political, absurd, everyday, and more.',
      },
    };
  }

  if (route === 'pricing') {
    return {
      title: 'Cartoon Packs & Pricing — Near Insanity',
      description:
        'Cartoons from $20, with your website URL engraved on the artwork and the commercial license included.',
      path: '/pricing',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Cartoon Packs & Pricing — Near Insanity',
        url: `${SITE}/pricing`,
        description:
          'Cartoons from $20, with your website URL engraved on the artwork.',
      },
    };
  }

  if (route === 'contact') {
    return {
      title: 'Contact Bob Johnson — Near Insanity',
      description:
        'Questions about a cartoon, pack, license, or putting your website on the artwork? Call or email Bob directly.',
      path: '/contact',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact Bob Johnson — Near Insanity',
        url: `${SITE}/contact`,
      },
    };
  }

  if (route === 'privacy') {
    return {
      title: 'Privacy & Refund Policy — Near Insanity',
      description:
        'What Near Insanity collects, how payments are handled, and exactly when a cartoon pack, engraving, or membership can be refunded.',
      path: '/privacy',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Privacy & Refund Policy — Near Insanity',
        url: `${SITE}/privacy`,
        dateModified: '2026-12-26',
        description:
          'Privacy policy, refund and cancellation terms for Near Insanity cartoon packs, engraving, and memberships.',
      },
    };
  }

  if (route === 'blog') {
    return {
      title: 'The Notebook — Near Insanity',
      description:
        'Short reads on humor, marketing, and why absurdity sticks. A new post every Friday.',
      path: '/blog',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'The Notebook — Near Insanity',
        url: `${SITE}/blog`,
        description:
          'Short reads on humor, marketing, and why absurdity sticks.',
      },
    };
  }

  if (route === 'signin' || route === 'checkout' || route === 'account') {
    const path = `/${route}`;
    const copy = {
      signin: {
        title: 'Sign in — Near Insanity',
        description: 'Sign in to use your credits and check out cartoons.',
      },
      checkout: {
        title: 'Checkout — Near Insanity',
        description: 'Review your cartoon selection and complete checkout.',
      },
      account: {
        title: 'Your cartoons — Near Insanity',
        description: 'Your downloads, credits, and past orders.',
      },
    }[route];
    return {
      title: copy.title,
      description: copy.description,
      path,
      noindex: true,
      schema: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: copy.title,
        url: `${SITE}${path}`,
      },
    };
  }

  return {
    title: 'Near Insanity — Cartoons that get noticed.',
    description:
      'Hand-drawn single-panel cartoons for social posts, email newsletters, ads, and websites — with your website engraved on the artwork. Commercial license included. New panel every Friday.',
    path: '/',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          name: 'Near Insanity',
          url: `${SITE}/`,
          logo: `${SITE}/favicon.svg`,
          founder: { '@type': 'Person', name: 'Bob Johnson' },
          description:
            'Hand-drawn single-panel cartoons for brands, licensed for social, email, ads, websites, and print.',
        },
        {
          '@type': 'WebSite',
          name: 'Near Insanity',
          url: `${SITE}/`,
        },
      ],
    },
  };
}

export function applySeo(route: string) {
  const seo = seoForRoute(route);
  const url = `${SITE}${seo.path}`;

  document.title = seo.title;
  setMeta('name', 'description', seo.description);
  setMeta('name', 'robots', seo.noindex ? 'noindex,nofollow' : 'index,follow');
  setMeta('name', 'author', 'Bob Johnson');
  setMeta('property', 'og:site_name', 'Near Insanity');
  setMeta('property', 'og:type', seo.type ?? 'website');
  setMeta('property', 'og:title', seo.title);
  setMeta('property', 'og:description', seo.description);
  setMeta('property', 'og:url', url);
  setMeta('property', 'og:image', OG_IMAGE);
  setMeta('property', 'og:locale', 'en_US');
  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', seo.title);
  setMeta('name', 'twitter:description', seo.description);
  setMeta('name', 'twitter:image', OG_IMAGE);
  setCanonical(url);
  setJsonLd(seo.schema);
}
