export type AppRoute = '/' | '/privacy-policy' | '/terms-of-service';

export interface RouteMeta {
  title: string;
  description: string;
}

export const ROUTE_METADATA: Record<AppRoute, RouteMeta> = {
  '/': {
    title: 'SwiftTill — Mobile POS for Independent Counters',
    description:
      'Turn any smartphone into a fast point-of-sale counter. Accept contactless tap-to-pay, keep ringing up sales offline, and close out shifts in minutes.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy — SwiftTill',
    description:
      'How SwiftTill handles personal information, Google OAuth 2.0 authentication data, security practices, retention, and user privacy rights.',
  },
  '/terms-of-service': {
    title: 'Terms of Service — SwiftTill',
    description:
      'Terms and conditions governing use of the SwiftTill mobile point-of-sale website, interactive demo, and associated services.',
  },
};

export function normalizeRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/privacy-policy') return '/privacy-policy';
  if (cleaned === '/terms-of-service') return '/terms-of-service';
  return '/';
}

export function applyRouteMeta(route: AppRoute) {
  const meta = ROUTE_METADATA[route];
  document.title = meta.title;

  const setMetaContent = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.setAttribute('content', content);
  };

  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[property="og:description"]', meta.description);
}

export function scrollToSectionId(hash: string) {
  const id = hash.replace(/^#/, '');
  if (!id || id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
