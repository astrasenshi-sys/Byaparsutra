import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const pr = require('../pricing.js');

test('Pricing page keeps configured ERP_LOGIN_URL and CONTACT_CONFIG', () => {
  assert.equal(pr.ERP_LOGIN_URL, 'https://app.byaparsutra.cv');
  assert.equal(pr.resolveLoginUrl(), 'https://app.byaparsutra.cv');
  assert.equal(pr.CONTACT_CONFIG.email, 'contact@byaparsutra.qzz.io');
  assert.equal(pr.CONTACT_CONFIG.phone, '+977-9707488977');

  const html = fs.readFileSync(path.resolve(process.cwd(), 'pricing.html'), 'utf8');
  assert.equal(html.includes('localhost:3001'), false);
  assert.ok(html.includes('href="https://app.byaparsutra.cv"'));
  assert.ok(html.includes('href="./support.html"'));
});

test('EN and NE pricing translation dictionaries share identical key sets', () => {
  const enKeys = Object.keys(pr.PRICING_TRANSLATIONS.en).sort();
  const neKeys = Object.keys(pr.PRICING_TRANSLATIONS.ne).sort();
  assert.deepEqual(enKeys, neKeys);
  for (const key of enKeys) {
    assert.ok(pr.PRICING_TRANSLATIONS.en[key].length > 0, `Empty EN value for ${key}`);
    assert.ok(pr.PRICING_TRANSLATIONS.ne[key].length > 0, `Empty NE value for ${key}`);
  }
});

test('Every data-i18n and data-i18n-placeholder key in pricing.html exists in EN and NE dictionaries', () => {
  const html = fs.readFileSync(path.resolve(process.cwd(), 'pricing.html'), 'utf8');
  const matches = [...html.matchAll(/data-i18n(?:-placeholder)?="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(matches.length > 40);
  for (const key of new Set(matches)) {
    assert.ok(
      Object.prototype.hasOwnProperty.call(pr.PRICING_TRANSLATIONS.en, key),
      `Missing EN translation key referenced in pricing.html: ${key}`
    );
    assert.ok(
      Object.prototype.hasOwnProperty.call(pr.PRICING_TRANSLATIONS.ne, key),
      `Missing NE translation key referenced in pricing.html: ${key}`
    );
  }
});

test('getBillingCycleCopy returns Monthly and Yearly views without inventing subscription prices or discounts', () => {
  const monthlyEn = pr.getBillingCycleCopy('monthly', 'en');
  const yearlyEn = pr.getBillingCycleCopy('yearly', 'en');
  const yearlyNe = pr.getBillingCycleCopy('yearly', 'ne');

  assert.equal(monthlyEn.cycle, 'monthly');
  assert.equal(monthlyEn.starterPrice, 'FREE');
  assert.equal(monthlyEn.businessPrice, 'Price TBD');
  assert.equal(monthlyEn.enterprisePrice, 'Custom Pricing');
  assert.notEqual(monthlyEn.heroNote, yearlyEn.heroNote);
  assert.equal(yearlyEn.businessPrice, 'Price TBD');
  assert.equal(yearlyNe.starterPrice, 'निःशुल्क (FREE)');
  assert.equal(yearlyNe.businessPrice, 'मूल्य TBD');
});

test('normalizePlanKey constrains selection to starter, business, or enterprise', () => {
  assert.equal(pr.normalizePlanKey('starter'), 'starter');
  assert.equal(pr.normalizePlanKey('business'), 'business');
  assert.equal(pr.normalizePlanKey('enterprise'), 'enterprise');
  assert.equal(pr.normalizePlanKey('invalid'), 'business');
});

test('validateSalesInquiryForm validates required fields and buildSalesMailtoHref includes plan and cycle', () => {
  const bad = pr.validateSalesInquiryForm(
    { name: 'A', email: 'not-email', phone: '12', message: 'short' },
    'en'
  );
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.message);

  const ok = pr.validateSalesInquiryForm(
    {
      plan: 'enterprise',
      cycle: 'yearly',
      name: 'Kiran Thapa',
      business: 'Bheri Distributors',
      email: 'kiran@example.com',
      phone: '+977-9800000000',
      message: 'Need multi-branch setup across Surkhet and Nepalgunj.',
    },
    'en'
  );
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});

  const mailto = pr.buildSalesMailtoHref({
    plan: 'enterprise',
    cycle: 'yearly',
    name: 'Kiran Thapa',
    business: 'Bheri Distributors',
    email: 'kiran@example.com',
    message: 'Need multi-branch setup.',
  });
  assert.ok(mailto.startsWith(`mailto:${pr.CONTACT_CONFIG.emailAddressForMailto}?subject=`));
  assert.ok(mailto.includes('ENTERPRISE'));
  assert.ok(mailto.includes('Yearly'));
});
