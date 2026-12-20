import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const sup = require('../support.js');

test('Support page keeps configured ERP_LOGIN_URL, contact config, and clean fallback hrefs', () => {
  assert.equal(sup.ERP_LOGIN_URL, 'https://app.byaparsutra.cv');
  assert.equal(sup.SUPPORT_CONFIG.email, 'contact@byaparsutra.qzz.io');
  assert.equal(sup.SUPPORT_CONFIG.phone, '+977-9707488977');

  const html = fs.readFileSync(path.resolve(process.cwd(), 'support.html'), 'utf8');
  assert.equal(html.includes('localhost:3001'), false);
  assert.ok(html.includes('href="https://app.byaparsutra.cv"'));
  assert.ok(html.includes('href="./index.html"'));
  assert.ok(html.includes('href="./pricing.html"'));
});

test('EN and NE support translation dictionaries share identical key sets and cover all support.html keys', () => {
  const enKeys = Object.keys(sup.SUPPORT_TRANSLATIONS.en).sort();
  const neKeys = Object.keys(sup.SUPPORT_TRANSLATIONS.ne).sort();
  assert.deepEqual(enKeys, neKeys);

  for (const key of enKeys) {
    assert.ok(sup.SUPPORT_TRANSLATIONS.en[key].length > 0, `Empty EN translation for ${key}`);
    assert.ok(sup.SUPPORT_TRANSLATIONS.ne[key].length > 0, `Empty NE translation for ${key}`);
  }

  const html = fs.readFileSync(path.resolve(process.cwd(), 'support.html'), 'utf8');
  const refs = [
    ...html.matchAll(/data-i18n(?:-(?:placeholder|aria|title))?="([^"]+)"/g),
  ].map((m) => m[1]);
  assert.ok(refs.length > 40);
  for (const key of new Set(refs)) {
    assert.ok(
      Object.prototype.hasOwnProperty.call(sup.SUPPORT_TRANSLATIONS.en, key),
      `Missing EN key in support.js: ${key}`
    );
    assert.ok(
      Object.prototype.hasOwnProperty.call(sup.SUPPORT_TRANSLATIONS.ne, key),
      `Missing NE key in support.js: ${key}`
    );
  }
});

test('10 help categories, 8 popular guides, and 54 shared FAQs are complete and referentially valid', () => {
  assert.equal(sup.HELP_CATEGORIES.length, 10);
  assert.equal(sup.POPULAR_GUIDES.length, 8);
  assert.equal(sup.FAQ_DATASET.length, 54);

  const catIds = new Set<string>(sup.HELP_CATEGORIES.map((c: { id: string }) => c.id));
  const faqIds = new Set<string>(sup.FAQ_DATASET.map((f: { id: string }) => f.id));
  assert.equal(faqIds.size, 54);

  const counts = sup.getCategoryArticleCounts();
  let sum = 0;
  for (const catId of catIds) {
    assert.ok(counts[catId] >= 4, `Category ${catId} should have >= 4 FAQs`);
    sum += counts[catId];
  }
  assert.equal(sum, 54);

  for (const faq of sup.FAQ_DATASET) {
    assert.ok(catIds.has(faq.category), `Invalid category on ${faq.id}`);
    assert.ok(faq.questionEn.length > 5 && faq.questionNe.length > 5, `Missing question on ${faq.id}`);
    assert.ok(faq.answerEn.length > 20 && faq.answerNe.length > 20, `Missing answer on ${faq.id}`);
    for (const relId of faq.relatedIds || []) {
      assert.ok(faqIds.has(relId), `Missing related FAQ id ${relId} referenced by ${faq.id}`);
    }
  }

  for (const guide of sup.POPULAR_GUIDES) {
    assert.ok(catIds.has(guide.category), `Invalid guide category on ${guide.id}`);
    assert.ok(guide.stepsEn.length >= 3 && guide.stepsNe.length >= 3);
  }
});

test('FAQ search and chatbot match English, Nepali, and Romanized Nepali queries accurately', () => {
  const enBarcode = sup.answerChatbotQuery('How do I scan barcodes?', 'en');
  assert.equal(enBarcode.matched, true);
  assert.equal(enBarcode.faq.id, 'pb_scan');
  assert.ok(enBarcode.relatedFaqs.length >= 2);

  const neUdhaar = sup.answerChatbotQuery('ग्राहकको उधारो कसरी दर्ता गर्ने', 'ne');
  assert.equal(neUdhaar.matched, true);
  assert.equal(neUdhaar.faq.category, 'credit_udhaar');
  assert.ok(neUdhaar.replyText.includes('उधारो'));

  const romanized = sup.searchFaqs('udharo');
  assert.ok(romanized.length > 0);
  assert.equal(romanized[0].item.category, 'credit_udhaar');

  const profitRomanized = sup.searchFaqs('nafa');
  assert.ok(profitRomanized.length > 0);
  assert.equal(profitRomanized[0].item.id, 'rep_profit');
});

test('Chatbot returns exact bilingual fallback message when no reliable match is found', () => {
  const unknownEn = sup.answerChatbotQuery('quantum satellite crypto miner', 'en');
  assert.equal(unknownEn.matched, false);
  assert.equal(unknownEn.faq, null);
  assert.equal(
    unknownEn.replyText,
    "I couldn't find a verified answer to your question. Please contact BYAPARSUTRA Support for assistance."
  );

  const unknownNe = sup.answerChatbotQuery('asdfghjkl qwertyuiop', 'ne');
  assert.equal(unknownNe.matched, false);
  assert.equal(
    unknownNe.replyText,
    'तपाईंको प्रश्नको प्रमाणित उत्तर भेटिएन। कृपया BYAPARSUTRA Support मा सम्पर्क गर्नुहोस्।'
  );
});

test('resolveContactChannels handles unconfigured vs configured WhatsApp and hours cleanly', () => {
  const current = sup.resolveContactChannels(sup.SUPPORT_CONFIG);
  assert.equal(current.email.configured, true);
  assert.equal(current.phone.configured, true);
  assert.equal(current.whatsapp.configured, false);
  assert.equal(current.hours.configured, false);

  const custom = sup.resolveContactChannels({
    ...sup.SUPPORT_CONFIG,
    whatsappNumber: '+977-9800000000',
    businessHoursEn: 'Sun-Fri 10am-6pm',
  });
  assert.equal(custom.whatsapp.configured, true);
  assert.equal(custom.whatsapp.href, 'https://wa.me/9779800000000');
  assert.equal(custom.hours.configured, true);
});

test('validateSupportTicketForm enforces required fields and buildTicketMailtoHref encodes safely', () => {
  const invalid = sup.validateSupportTicketForm(
    { name: 'A', email: 'bad', subject: 'Hi', description: 'short' },
    'en'
  );
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.description);

  const valid = sup.validateSupportTicketForm(
    {
      name: 'Sita Adhikari',
      email: 'sita@example.com',
      subject: 'Thermal printer setup',
      category: 'pos_billing',
      description: 'Need help configuring 80mm receipt printer margin.',
    },
    'en'
  );
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});

  const mailto = sup.buildTicketMailtoHref({
    name: 'Sita Adhikari',
    email: 'sita@example.com',
    subject: 'Thermal printer setup',
    category: 'pos_billing',
    description: 'Need help configuring 80mm receipt printer margin.',
  });
  assert.ok(mailto.startsWith('mailto:contact@byaparsutra.qzz.io?subject='));
  assert.ok(mailto.includes('Thermal%20printer%20setup'));
});
