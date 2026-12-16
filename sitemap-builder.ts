export interface SitemapRoute {
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export const DEFAULT_SITE_ORIGIN = 'https://byaparsutra.cv';

export const PUBLIC_SITEMAP_ROUTES: readonly SitemapRoute[] = [
  {path: '/', changefreq: 'weekly', priority: '1.0'},
  {path: '/pricing', changefreq: 'weekly', priority: '0.9'},
  {path: '/support', changefreq: 'weekly', priority: '0.9'},
];

export function isXmlRoutePathname(pathname: string): boolean {
  const clean = String(pathname || '').trim().toLowerCase();
  return (
    clean === '/xml' ||
    clean === '/xml/' ||
    clean === '/sitemap.xml' ||
    clean === '/sitemap.xml/' ||
    clean === '/sitemap' ||
    clean === '/sitemap/'
  );
}

export function escapeXml(value: string): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function normalizeOrigin(rawOrigin?: string): string {
  const candidate = String(rawOrigin || '').trim();
  if (!candidate) return DEFAULT_SITE_ORIGIN;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.origin;
    }
  } catch {
    // Fall back to default site origin
  }
  return DEFAULT_SITE_ORIGIN;
}

export function resolveRequestOrigin(
  headers: Record<string, string | string[] | undefined>,
  appUrlEnv?: string
): string {
  const rawHost = headers['x-forwarded-host'] ?? headers.host;
  const host = Array.isArray(rawHost) ? rawHost[0] : rawHost;

  const rawProto = headers['x-forwarded-proto'];
  const protoHeader = Array.isArray(rawProto) ? rawProto[0] : rawProto;

  if (host && host.trim()) {
    const cleanHost = host.split(',')[0].trim();
    const cleanProto =
      protoHeader && protoHeader.trim()
        ? protoHeader.split(',')[0].trim()
        : cleanHost.startsWith('localhost') || cleanHost.startsWith('127.0.0.1')
          ? 'http'
          : 'https';
    return normalizeOrigin(`${cleanProto}://${cleanHost}`);
  }

  return normalizeOrigin(appUrlEnv);
}

export function buildSitemapXml(
  origin: string = DEFAULT_SITE_ORIGIN,
  lastmod: string = '2026-12-16'
): string {
  const base = normalizeOrigin(origin);
  const entries = PUBLIC_SITEMAP_ROUTES.map((route) => {
    const loc = route.path === '/' ? `${base}/` : `${base}${route.path}`;
    return [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <lastmod>${escapeXml(lastmod)}</lastmod>`,
      `    <changefreq>${escapeXml(route.changefreq)}</changefreq>`,
      `    <priority>${escapeXml(route.priority)}</priority>`,
      '  </url>',
    ].join('\n');
  }).join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    '</urlset>',
    '',
  ].join('\n');
}
