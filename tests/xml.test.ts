import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_LASTMOD,
  DEFAULT_SITE_ORIGIN,
  PUBLIC_SITEMAP_ROUTES,
  buildRobotsTxt,
  buildSitemapXml,
  escapeXml,
  getXmlRouteTarget,
  isXmlRoutePathname,
  normalizeOrigin,
  resolveBuildOrigin,
  resolveRequestOrigin,
} from '../sitemap-builder';

test('getXmlRouteTarget and isXmlRoutePathname map all XML endpoints cleanly', () => {
  assert.equal(getXmlRouteTarget('/xml'), 'all');
  assert.equal(getXmlRouteTarget('/xml/'), 'all');
  assert.equal(getXmlRouteTarget('/sitemap.xml'), 'all');
  assert.equal(getXmlRouteTarget('/sitemap'), 'all');
  assert.equal(getXmlRouteTarget('/index.xml'), 'index');
  assert.equal(getXmlRouteTarget('/index/xml'), 'index');
  assert.equal(getXmlRouteTarget('/index/sitemap.xml'), 'index');
  assert.equal(getXmlRouteTarget('/pricing.xml'), 'pricing');
  assert.equal(getXmlRouteTarget('/pricing/xml'), 'pricing');
  assert.equal(getXmlRouteTarget('/pricing/xml/'), 'pricing');
  assert.equal(getXmlRouteTarget('/pricing/sitemap.xml'), 'pricing');
  assert.equal(getXmlRouteTarget('/support.xml'), 'support');
  assert.equal(getXmlRouteTarget('/support/xml'), 'support');
  assert.equal(getXmlRouteTarget('/support/xml/'), 'support');
  assert.equal(getXmlRouteTarget('/support/sitemap.xml'), 'support');

  assert.equal(isXmlRoutePathname('/sitemap.xml'), true);
  assert.equal(isXmlRoutePathname('/pricing.xml'), true);
  assert.equal(isXmlRoutePathname('/pricing/xml'), true);
  assert.equal(isXmlRoutePathname('/support.xml'), true);
  assert.equal(isXmlRoutePathname('/support/xml'), true);
  assert.equal(isXmlRoutePathname('/support'), false);
  assert.equal(isXmlRoutePathname('/pricing'), false);
  assert.equal(isXmlRoutePathname('/'), false);
});

test('escapeXml encodes special XML characters safely', () => {
  assert.equal(escapeXml(`a&b<c>"d"'e'`), 'a&amp;b&lt;c&gt;&quot;d&quot;&apos;e&apos;');
});

test('normalizeOrigin handles bare domain/ inputs and resolveRequestOrigin/resolveBuildOrigin prioritize SITE_URL and APP_URL', () => {
  assert.equal(normalizeOrigin('https://byaparsutra.cv/extra'), 'https://byaparsutra.cv');
  assert.equal(normalizeOrigin('byaparsutra.qzz.io/'), 'https://byaparsutra.qzz.io');
  assert.equal(normalizeOrigin('byaparsutra.cv/pricing'), 'https://byaparsutra.cv');
  assert.equal(normalizeOrigin('localhost:3000/'), 'http://localhost:3000');
  assert.equal(normalizeOrigin('MY_APP_URL'), DEFAULT_SITE_ORIGIN);
  assert.equal(normalizeOrigin('not-a-url'), DEFAULT_SITE_ORIGIN);

  assert.equal(resolveBuildOrigin('byaparsutra.qzz.io/', 'https://ais.run.app'), 'https://byaparsutra.qzz.io');
  assert.equal(resolveBuildOrigin('', 'https://ais-pre-example.run.app/'), 'https://ais-pre-example.run.app');
  assert.equal(resolveBuildOrigin('', 'MY_APP_URL'), DEFAULT_SITE_ORIGIN);

  assert.equal(resolveRequestOrigin({host: 'localhost:3000'}), 'http://localhost:3000');
  assert.equal(
    resolveRequestOrigin(
      {host: 'localhost:3000'},
      'https://ais-dev-example.run.app/sitemap.xml'
    ),
    'https://ais-dev-example.run.app'
  );
  assert.equal(
    resolveRequestOrigin(
      {host: 'localhost:3000'},
      'https://ais-dev-example.run.app',
      'byaparsutra.qzz.io/'
    ),
    'https://byaparsutra.qzz.io'
  );
  assert.equal(
    resolveRequestOrigin({
      'x-forwarded-proto': 'https',
      'x-forwarded-host': 'example.run.app',
      host: 'localhost:3000',
    }),
    'https://example.run.app'
  );
});

test('buildSitemapXml generates valid Sitemap 0.9 XML with canonical URLs only', () => {
  const allXml = buildSitemapXml('https://byaparsutra.cv', DEFAULT_LASTMOD, 'all');
  assert.ok(allXml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(allXml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
  assert.ok(allXml.includes('</urlset>'));

  // Only 3 canonical URLs — no duplicate .html routes
  assert.equal(PUBLIC_SITEMAP_ROUTES.length, 3);
  assert.equal(allXml.includes('.html</loc>'), false);
  assert.equal(allXml.includes('app.byaparsutra.cv'), false);

  for (const route of PUBLIC_SITEMAP_ROUTES) {
    const expected =
      route.path === '/' ? 'https://byaparsutra.cv/' : `https://byaparsutra.cv${route.path}`;
    assert.ok(allXml.includes(`<loc>${expected}</loc>`), `Missing ${expected}`);
  }

  const indexXml = buildSitemapXml('https://byaparsutra.cv', DEFAULT_LASTMOD, 'index');
  assert.ok(indexXml.includes('<loc>https://byaparsutra.cv/</loc>'));
  assert.equal(indexXml.includes('index.html'), false);
  assert.equal(indexXml.includes('pricing'), false);

  const pricingXml = buildSitemapXml('https://byaparsutra.cv', DEFAULT_LASTMOD, 'pricing');
  assert.ok(pricingXml.includes('<loc>https://byaparsutra.cv/pricing</loc>'));
  assert.equal(pricingXml.includes('pricing.html'), false);

  const supportXml = buildSitemapXml('https://byaparsutra.cv', DEFAULT_LASTMOD, 'support');
  assert.ok(supportXml.includes('<loc>https://byaparsutra.cv/support</loc>'));
  assert.equal(supportXml.includes('support.html'), false);
});

test('Root and public static XML files, robots.txt, and hosting configs stay in sync', () => {
  const files: Array<{name: string; target: 'all' | 'index' | 'pricing' | 'support'}> = [
    {name: 'sitemap.xml', target: 'all'},
    {name: 'index.xml', target: 'index'},
    {name: 'pricing.xml', target: 'pricing'},
    {name: 'support.xml', target: 'support'},
  ];

  for (const {name, target} of files) {
    const expected = buildSitemapXml(DEFAULT_SITE_ORIGIN, DEFAULT_LASTMOD, target);
    const rootContent = fs.readFileSync(path.resolve(process.cwd(), name), 'utf8');
    const publicContent = fs.readFileSync(path.resolve(process.cwd(), 'public', name), 'utf8');
    assert.equal(rootContent, expected, `Root ${name} mismatch`);
    assert.equal(publicContent, expected, `Public ${name} mismatch`);
    assert.equal(rootContent.includes('<!doctype html'), false);
    assert.equal(rootContent.includes('.html</loc>'), false);
  }

  const rootXml = fs.readFileSync(path.resolve(process.cwd(), 'xml'), 'utf8');
  assert.equal(rootXml, buildSitemapXml(DEFAULT_SITE_ORIGIN, DEFAULT_LASTMOD, 'all'));

  const expectedRobots = buildRobotsTxt(DEFAULT_SITE_ORIGIN);
  assert.ok(expectedRobots.includes('Disallow: /api/'));
  assert.ok(expectedRobots.includes('Disallow: /login'));
  assert.ok(expectedRobots.includes('Sitemap: https://byaparsutra.cv/sitemap.xml'));
  assert.equal(fs.readFileSync(path.resolve(process.cwd(), 'robots.txt'), 'utf8'), expectedRobots);
  assert.equal(
    fs.readFileSync(path.resolve(process.cwd(), 'public', 'robots.txt'), 'utf8'),
    expectedRobots
  );
  const redirects = fs.readFileSync(path.resolve(process.cwd(), 'public', '_redirects'), 'utf8');
  assert.ok(redirects.includes('/xml'));
  assert.ok(redirects.includes('/pricing/xml'));
  assert.ok(redirects.includes('/support/xml'));

  const htaccess = fs.readFileSync(path.resolve(process.cwd(), 'public', '.htaccess'), 'utf8');
  assert.ok(htaccess.includes('application/xml'));
  assert.ok(htaccess.includes('pricing/(xml'));
  assert.ok(htaccess.includes('support/(xml'));
  assert.ok(htaccess.includes('X-Robots-Tag'));
  assert.ok(htaccess.includes('R=301'));

  const vercelJson = fs.readFileSync(path.resolve(process.cwd(), 'vercel.json'), 'utf8');
  assert.ok(vercelJson.includes('/pricing/xml'));
  assert.ok(vercelJson.includes('/support/xml'));
  assert.ok(vercelJson.includes('X-Robots-Tag'));

  assert.ok(
    fs.readFileSync(path.resolve(process.cwd(), 'pricing.html'), 'utf8').includes('href="/pricing.xml"')
  );
  assert.ok(
    fs.readFileSync(path.resolve(process.cwd(), 'support.html'), 'utf8').includes('href="/support.xml"')
  );
});
