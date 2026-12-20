import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const bp = require('../script.js');

test('ERP_LOGIN_URL defaults to configured app.byaparsutra.cv login endpoint', () => {
  assert.equal(bp.ERP_LOGIN_URL, 'https://app.byaparsutra.cv');
  assert.equal(bp.resolveLoginUrl(), 'https://app.byaparsutra.cv');
  assert.equal(bp.resolveLoginUrl('https://erp.example.com/login'), 'https://erp.example.com/login');

  const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  assert.equal(html.includes('localhost:3001'), false);
  assert.ok(html.includes('href="https://app.byaparsutra.cv"'));
  assert.ok(html.includes('href="./support.html"'));
});

test('CONTACT_CONFIG exposes configured BYAPARSUTRA contact details', () => {
  assert.equal(bp.CONTACT_CONFIG.email, 'contact@byaparsutra.qzz.io');
  assert.equal(bp.CONTACT_CONFIG.phone, '+977-9707488977');
  assert.equal(bp.CONTACT_CONFIG.phoneHref, 'tel:+9779707488977');
  assert.ok(bp.CONTACT_CONFIG.addressEn.includes('Surkhet'));
});

test('EN and NE translation dictionaries share identical key sets', () => {
  const enKeys = Object.keys(bp.TRANSLATIONS.en).sort();
  const neKeys = Object.keys(bp.TRANSLATIONS.ne).sort();
  assert.deepEqual(enKeys, neKeys);
  for (const key of enKeys) {
    assert.ok(bp.TRANSLATIONS.en[key].length > 0, `Empty EN value for ${key}`);
    assert.ok(bp.TRANSLATIONS.ne[key].length > 0, `Empty NE value for ${key}`);
  }
});

test('Every data-i18n and data-i18n-placeholder key in index.html exists in EN and NE translations', () => {
  const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  const matches = [...html.matchAll(/data-i18n(?:-placeholder)?="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(matches.length > 50);
  for (const key of new Set(matches)) {
    assert.ok(
      Object.prototype.hasOwnProperty.call(bp.TRANSLATIONS.en, key),
      `Missing EN translation key referenced in index.html: ${key}`
    );
    assert.ok(
      Object.prototype.hasOwnProperty.call(bp.TRANSLATIONS.ne, key),
      `Missing NE translation key referenced in index.html: ${key}`
    );
  }
});

test('Theme and language toggle helpers alternate cleanly', () => {
  assert.equal(bp.getNextTheme('light'), 'dark');
  assert.equal(bp.getNextTheme('dark'), 'light');
  assert.equal(bp.getNextLang('en'), 'ne');
  assert.equal(bp.getNextLang('ne'), 'en');
});

test('AI_DEMO_QA includes all 7 requested Nepali questions and returns bilingual demo answers', () => {
  const expectedQuestions = {
    products: 'मेरो पसलमा कति वटा Product छन्?',
    lowstock: 'कुन सामानको Stock कम छ?',
    udhaar: 'ग्राहकको कुल उधारो कति छ?',
    todaysales: 'आज कति बिक्री भयो?',
    profit: 'यो महिनाको नाफा कति भयो?',
    bestseller: 'कुन सामान बढी बिक्री भयो?',
    supplier: 'Supplier लाई कति पैसा दिन बाँकी छ?',
  };

  assert.deepEqual(Object.keys(bp.AI_DEMO_QA), Object.keys(expectedQuestions));

  for (const [key, expectedQuestion] of Object.entries(expectedQuestions)) {
    assert.equal(bp.AI_DEMO_QA[key].question, expectedQuestion);

    const enAns = bp.getAiDemoAnswer(key, 'en');
    const neAns = bp.getAiDemoAnswer(key, 'ne');
    assert.equal(enAns.question, expectedQuestion);
    assert.equal(neAns.question, expectedQuestion);
    assert.ok(enAns.headline.length > 10);
    assert.ok(neAns.headline.length > 10);
    assert.notEqual(enAns.headline, neAns.headline);
    assert.equal(enAns.metrics.length, 3);
    assert.equal(neAns.metrics.length, 3);
  }

  // Fallback on unknown key returns default products demo answer
  const fallback = bp.getAiDemoAnswer('unknown_key', 'en');
  assert.equal(fallback.question, expectedQuestions.products);
});

test('matchesFilterCategory handles all and specific categories', () => {
  assert.equal(bp.matchesFilterCategory('low', 'all'), true);
  assert.equal(bp.matchesFilterCategory('low', 'low'), true);
  assert.equal(bp.matchesFilterCategory('ok', 'low'), false);
  assert.equal(bp.matchesFilterCategory('banking', ''), true);
});

test('validateContactForm rejects empty or invalid inputs and accepts valid inquiries', () => {
  const invalid = bp.validateContactForm(
    { name: 'A', email: 'bad-email', phone: '123', message: 'hi' },
    'en'
  );
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.message);

  const valid = bp.validateContactForm(
    {
      name: 'Sita Sharma',
      business: 'Kathmandu Electronics',
      email: 'sita@example.com',
      phone: '+977 9800000000',
      message: 'Looking for multi-branch POS and warranty tracking.',
    },
    'en'
  );
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoHref formats inquiry details safely', () => {
  const href = bp.buildMailtoHref({
    name: 'Ramesh',
    business: 'Himal Store',
    email: 'ramesh@example.com',
    message: 'Interested in BYAPARSUTRA.',
  });
  assert.ok(href.startsWith(`mailto:${bp.CONTACT_CONFIG.emailAddressForMailto}?subject=`));
  assert.ok(href.includes('Himal%20Store'));
});

test('Homepage Pricing section exists and getHomepagePricingCopy toggles Monthly/Yearly without inventing prices', () => {
  const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  assert.ok(html.includes('id="pricing"'));
  assert.ok(html.includes('id="hp-billing-toggle"'));
  assert.ok(html.includes('id="hp-pricing-faq"'));

  const enMonthly = bp.getHomepagePricingCopy('monthly', 'en');
  assert.equal(enMonthly.cycle, 'monthly');
  assert.equal(enMonthly.starterPrice, 'FREE');
  assert.equal(enMonthly.businessPrice, 'Price TBD');
  assert.equal(enMonthly.enterprisePrice, 'Custom Pricing');
  assert.match(enMonthly.businessCycle, /Monthly/i);

  const enYearly = bp.getHomepagePricingCopy('yearly', 'en');
  assert.equal(enYearly.cycle, 'yearly');
  assert.equal(enYearly.businessPrice, 'Price TBD');
  assert.match(enYearly.businessCycle, /Yearly/i);
  assert.equal(/Rs\.|NPR|20%|50%|trial/i.test(enYearly.billingNote), false);

  const neYearly = bp.getHomepagePricingCopy('yearly', 'ne');
  assert.equal(neYearly.starterPrice, 'निःशुल्क (FREE)');
  assert.equal(neYearly.businessPrice, 'मूल्य TBD');
});
