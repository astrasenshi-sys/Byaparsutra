export type SitemapTarget = 'all' | 'index' | 'pricing' | 'support';

export interface SitemapRoute {
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export const DEFAULT_SITE_ORIGIN = 'https://byaparsutra.cv';
export const DEFAULT_LASTMOD = '2026-12-20';

export const PUBLIC_SITEMAP_ROUTES: readonly SitemapRoute[] = [
  {path: '/', changefreq: 'weekly', priority: '1.0'},
  {path: '/pricing', changefreq: 'weekly', priority: '0.9'},
  {path: '/support', changefreq: 'weekly', priority: '0.9'},
];

const ROUTE_MAP: Record<SitemapTarget, readonly SitemapRoute[]> = {
  all: PUBLIC_SITEMAP_ROUTES,
  index: PUBLIC_SITEMAP_ROUTES.filter((r) => r.path === '/'),
  pricing: PUBLIC_SITEMAP_ROUTES.filter((r) => r.path === '/pricing'),
  support: PUBLIC_SITEMAP_ROUTES.filter((r) => r.path === '/support'),
};

export function getXmlRouteTarget(pathname: string): SitemapTarget | null {
  const clean = String(pathname || '').trim().toLowerCase();
  if (
    clean === '/xml' ||
    clean === '/xml/' ||
    clean === '/sitemap.xml' ||
    clean === '/sitemap.xml/' ||
    clean === '/sitemap' ||
    clean === '/sitemap/'
  ) {
    return 'all';
  }
  if (
    clean === '/index.xml' ||
    clean === '/index.xml/' ||
    clean === '/index/xml' ||
    clean === '/index/xml/' ||
    clean === '/index/sitemap.xml'
  ) {
    return 'index';
  }
  if (
    clean === '/pricing.xml' ||
    clean === '/pricing.xml/' ||
    clean === '/pricing/xml' ||
    clean === '/pricing/xml/' ||
    clean === '/pricing/sitemap.xml'
  ) {
    return 'pricing';
  }
  if (
    clean === '/support.xml' ||
    clean === '/support.xml/' ||
    clean === '/support/xml' ||
    clean === '/support/xml/' ||
    clean === '/support/sitemap.xml'
  ) {
    return 'support';
  }
  return null;
}

export function isXmlRoutePathname(pathname: string): boolean {
  return getXmlRouteTarget(pathname) !== null;
}

export function escapeXml(value: string): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function isLocalHostname(hostValue: string): boolean {
  const lower = hostValue.toLowerCase();
  return (
    lower.startsWith('localhost') ||
    lower.startsWith('127.0.0.1') ||
    lower.startsWith('0.0.0.0')
  );
}

export function normalizeOrigin(rawOrigin?: string): string {
  const candidate = String(rawOrigin || '').trim();
  if (!candidate || candidate === 'MY_APP_URL') return DEFAULT_SITE_ORIGIN;

  const hasExplicitScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(candidate);
  const urlCandidate = hasExplicitScheme
    ? candidate
    : candidate.includes('.') || isLocalHostname(candidate)
      ? `${isLocalHostname(candidate) ? 'http' : 'https'}://${candidate.replace(/^\/+/, '')}`
      : '';

  if (!urlCandidate) return DEFAULT_SITE_ORIGIN;

  try {
    const parsed = new URL(urlCandidate);
    if (
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      (parsed.hostname.includes('.') || isLocalHostname(parsed.hostname))
    ) {
      return parsed.origin;
    }
  } catch {
    // Fall back to default site origin
  }
  return DEFAULT_SITE_ORIGIN;
}

export function resolveBuildOrigin(
  siteUrlEnv?: string,
  appUrlEnv?: string
): string {
  const cleanSite = String(siteUrlEnv || '').trim();
  if (cleanSite && cleanSite !== 'MY_SITE_URL') {
    return normalizeOrigin(cleanSite);
  }
  const cleanApp = String(appUrlEnv || '').trim();
  if (cleanApp && cleanApp !== 'MY_APP_URL') {
    return normalizeOrigin(cleanApp);
  }
  return DEFAULT_SITE_ORIGIN;
}

export function resolveRequestOrigin(
  headers: Record<string, string | string[] | undefined>,
  appUrlEnv?: string,
  siteUrlEnv?: string
): string {
  const cleanSite = String(siteUrlEnv || '').trim();
  if (cleanSite && cleanSite !== 'MY_SITE_URL') {
    return normalizeOrigin(cleanSite);
  }

  const rawForwardedHost = headers['x-forwarded-host'];
  const forwardedHost = (
    Array.isArray(rawForwardedHost) ? rawForwardedHost[0] : rawForwardedHost || ''
  )
    .split(',')[0]
    .trim();

  const rawProto = headers['x-forwarded-proto'];
  const protoHeader = (Array.isArray(rawProto) ? rawProto[0] : rawProto || '')
    .split(',')[0]
    .trim();

  if (forwardedHost && !isLocalHostname(forwardedHost)) {
    const proto = protoHeader || 'https';
    return normalizeOrigin(`${proto}://${forwardedHost}`);
  }

  const cleanEnv = String(appUrlEnv || '').trim();
  if (cleanEnv && cleanEnv !== 'MY_APP_URL') {
    const normalizedEnv = normalizeOrigin(cleanEnv);
    if (normalizedEnv !== DEFAULT_SITE_ORIGIN || cleanEnv.includes('byaparsutra.cv')) {
      return normalizedEnv;
    }
  }

  const rawHost = headers.host;
  const host = (Array.isArray(rawHost) ? rawHost[0] : rawHost || '')
    .split(',')[0]
    .trim();
  if (host) {
    const proto = protoHeader || (isLocalHostname(host) ? 'http' : 'https');
    return normalizeOrigin(`${proto}://${host}`);
  }

  return DEFAULT_SITE_ORIGIN;
}

export function buildSitemapXml(
  origin: string = DEFAULT_SITE_ORIGIN,
  lastmod: string = DEFAULT_LASTMOD,
  target: SitemapTarget = 'all'
): string {
  const base = normalizeOrigin(origin);
  const routes = ROUTE_MAP[target] || ROUTE_MAP.all;
  const entries = routes
    .map((route) => {
      const loc = route.path === '/' ? `${base}/` : `${base}${route.path}`;
      return [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${escapeXml(lastmod)}</lastmod>`,
        `    <changefreq>${escapeXml(route.changefreq)}</changefreq>`,
        `    <priority>${escapeXml(route.priority)}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    '</urlset>',
    '',
  ].join('\n');
}

export function buildRobotsTxt(origin: string = DEFAULT_SITE_ORIGIN): string {
  const base = normalizeOrigin(origin);
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /admin/',
    'Disallow: /dashboard/',
    'Disallow: /login',
    'Disallow: /inbox',
    'Disallow: /inbox.html',
    'Disallow: /app/',
    'Disallow: /private/',
    '',
    '# Note: app.byaparsutra.cv is a separate subdomain and requires its own',
    '# robots.txt (Disallow: /) and X-Robots-Tag: noindex, nofollow header.',
    `Sitemap: ${base}/sitemap.xml`,
    '',
  ].join('\n');
}
