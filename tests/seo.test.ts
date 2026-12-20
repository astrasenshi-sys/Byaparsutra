import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

interface PageSeoExpectation {
  file: string;
  canonical: string;
  expectedTypes: string[];
}

const PAGES: PageSeoExpectation[] = [
  {
    file: 'index.html',
    canonical: 'https://byaparsutra.cv/',
    expectedTypes: ['Organization', 'WebSite', 'SoftwareApplication', 'FAQPage'],
  },
  {
    file: 'pricing.html',
    canonical: 'https://byaparsutra.cv/pricing',
    expectedTypes: ['Organization', 'WebSite', 'WebPage', 'BreadcrumbList', 'FAQPage'],
  },
  {
    file: 'support.html',
    canonical: 'https://byaparsutra.cv/support',
    expectedTypes: ['Organization', 'WebSite', 'WebPage', 'BreadcrumbList'],
  },
];

function decodeEntities(raw: string): string {
  return raw.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&apos;/g, "'");
}

test('All public pages define complete, properly sized SEO, canonical, robots, OG, and Twitter metadata', () => {
  for (const {file, canonical} of PAGES) {
    const html = fs.readFileSync(path.resolve(process.cwd(), file), 'utf8');

    const titleMatch = html.match(/<title>([^<]+)<\/title>/);
    assert.ok(titleMatch, `${file} missing <title>`);
    const title = decodeEntities(titleMatch[1]);
    assert.ok(title.length >= 30 && title.length <= 65, `${file} title length ${title.length}: "${title}"`);
    assert.ok(title.includes('BYAPARSUTRA'), `${file} title missing brand`);

    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/);
    assert.ok(descMatch, `${file} missing meta description`);
    const desc = decodeEntities(descMatch[1]);
    assert.ok(desc.length >= 120 && desc.length <= 160, `${file} description length ${desc.length}: "${desc}"`);

    assert.ok(
      html.includes(`<link rel="canonical" href="${canonical}" />`),
      `${file} missing canonical ${canonical}`
    );
    assert.ok(
      html.includes('<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />'),
      `${file} missing index/follow robots meta`
    );

    for (const tag of [
      'property="og:type"',
      'property="og:site_name"',
      `property="og:url" content="${canonical}"`,
      'property="og:title"',
      'property="og:description"',
      'property="og:image" content="https://byaparsutra.cv/assets/images/og-share-card.jpg"',
      'property="og:image:width" content="1200"',
      'property="og:image:height" content="630"',
      'name="twitter:card" content="summary_large_image"',
      'name="twitter:title"',
      'name="twitter:description"',
      'name="twitter:image" content="https://byaparsutra.cv/assets/images/og-share-card.jpg"',
    ]) {
      assert.ok(html.includes(tag), `${file} missing ${tag}`);
    }

    const h1Count = [...html.matchAll(/<h1\b/g)].length;
    assert.equal(h1Count, 1, `${file} should have exactly 1 <h1>`);
  }

  const ogPath = path.resolve(process.cwd(), 'assets/images/og-share-card.jpg');
  assert.ok(fs.existsSync(ogPath), 'og-share-card.jpg must exist');
  const ogSize = fs.statSync(ogPath).size;
  assert.ok(ogSize > 10_000 && ogSize < 200_000, `Unexpected og-share-card.jpg size: ${ogSize}`);
});

test('All public pages emit valid Schema.org JSON-LD using accurate existing company data only', () => {
  for (const {file, expectedTypes} of PAGES) {
    const html = fs.readFileSync(path.resolve(process.cwd(), file), 'utf8');
    const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(jsonLdMatch, `${file} missing JSON-LD script`);
    const data = JSON.parse(jsonLdMatch[1]) as {
      '@context': string;
      '@graph': Array<Record<string, unknown>>;
    };
    assert.equal(data['@context'], 'https://schema.org');
    assert.ok(Array.isArray(data['@graph']));

    const presentTypes = data['@graph'].map((item) => String(item['@type']));
    for (const type of expectedTypes) {
      assert.ok(presentTypes.includes(type), `${file} missing JSON-LD type ${type}`);
    }

    const org = data['@graph'].find((item) => item['@type'] === 'Organization');
    assert.ok(org);
    assert.equal(org.name, 'BYAPARSUTRA');
    assert.equal(org.alternateName, 'व्यापारसूत्र');
    assert.equal(org.email, 'contact@byaparsutra.qzz.io');
    assert.equal(org.telephone, '+977-9707488977');
    assert.equal((org.address as Record<string, unknown>).addressLocality, 'Surkhet');
    assert.equal((org.address as Record<string, unknown>).addressCountry, 'NP');

    // Guard against invented fields or fake ratings
    const rawJson = jsonLdMatch[1];
    assert.equal(rawJson.includes('aggregateRating'), false);
    assert.equal(rawJson.includes('taxID'), false);
    assert.equal(rawJson.includes('vatID'), false);
    assert.equal(rawJson.includes('sameAs'), false);
  }
});

test('All links to private app.byaparsutra.cv carry rel="nofollow" and content images have explicit dimensions', () => {
  for (const {file} of PAGES) {
    const html = fs.readFileSync(path.resolve(process.cwd(), file), 'utf8');
    const appLinks = [...html.matchAll(/<a\b[^>]*href="https:\/\/app\.byaparsutra\.cv"[^>]*>/g)].map((m) => m[0]);
    assert.ok(appLinks.length >= 5, `${file} expected ERP login links`);
    for (const tag of appLinks) {
      assert.ok(tag.includes('rel="nofollow"'), `${file} app link missing rel="nofollow": ${tag}`);
    }

    const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
    for (const img of imgs) {
      assert.ok(/\bwidth="\d+"/.test(img), `${file} image missing width: ${img}`);
      assert.ok(/\bheight="\d+"/.test(img), `${file} image missing height: ${img}`);
    }
  }

  const supportHtml = fs.readFileSync(path.resolve(process.cwd(), 'support.html'), 'utf8');
  assert.ok(supportHtml.includes('<noscript>'), 'support.html should provide crawlable noscript content');
  assert.ok(supportHtml.includes('Getting Started'), 'support.html noscript missing categories');
  assert.ok(supportHtml.includes('contact@byaparsutra.qzz.io'), 'support.html noscript missing contact details');
});
