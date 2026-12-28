import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/data/products.js';
import jobOpeningsData from '../src/data/jobOpeningsData';
import { blogData } from '../src/data/blogData';
import { resolveBookingQueue, STATIC_BOOKING_QUEUES } from '../src/services/demoBookingApi';
import {
  buildJobDetailStructuredData,
  formatJobPosted,
  jobAgeInDays,
  normalizeJob,
  postedToDatePosted,
} from '../src/utils/careersJobPostingSchema';
import { buildBlogPostArticleStructuredData } from '../src/utils/blogPostArticleSchema';
import { searchIndex, searchSite } from '../src/utils/searchIndex';

describe('demo booking', () => {
  it('finds a booking queue for every product', () => {
    for (const product of products) {
      assert.equal(resolveBookingQueue(product.bookingQueue, STATIC_BOOKING_QUEUES), product.bookingQueue, product.name);
    }
  });

  it('maps legacy queue slugs to their current ones', () => {
    assert.equal(resolveBookingQueue('eup-suite-20', STATIC_BOOKING_QUEUES), 'eup-suite-20');
    assert.equal(resolveBookingQueue('eup-dashboard', STATIC_BOOKING_QUEUES), 'eup-suite-20');
    assert.equal(resolveBookingQueue('undash-cop-studio', STATIC_BOOKING_QUEUES), 'undash-studio');
    assert.equal(resolveBookingQueue('unknown', STATIC_BOOKING_QUEUES), null);
    const beforeNewQueues = STATIC_BOOKING_QUEUES.filter((q) => q.slug !== 'tetherfit');
    assert.equal(resolveBookingQueue('tetherfit', beforeNewQueues), 'general');
    const beforeVirtualOffice = STATIC_BOOKING_QUEUES.filter((q) => q.slug !== 'eup-virtual-office');
    assert.equal(resolveBookingQueue('eup-virtual-office', beforeVirtualOffice), 'eup-suite-20');
  });
});

describe('job listings', () => {
  const now = new Date('2026-12-28T00:00:00Z');
  const job = jobOpeningsData[0];

  it('parses posting ages', () => {
    assert.equal(jobAgeInDays('27 weeks ago', now), 189);
    assert.equal(jobAgeInDays('2 days ago', now), 2);
    assert.equal(jobAgeInDays('2026-12-18', now), 10);
    assert.equal(postedToDatePosted('1 week ago', now), '2026-12-21');
    assert.equal(formatJobPosted('2026-06-22', now), 'June 2026');
  });

  it('drops the urgent flag on stale listings', () => {
    assert.equal(normalizeJob({ ...job, urgent: true, posted: '27 weeks ago' }, now).urgent, false);
    assert.equal(normalizeJob({ ...job, urgent: true, posted: '3 days ago' }, now).urgent, true);
  });

  it('never emits an expired validThrough', () => {
    const graph = (posted: string) =>
      (buildJobDetailStructuredData({ ...job, posted })['@graph'] as Record<string, unknown>[])[0];
    assert.equal(graph('27 weeks ago').validThrough, undefined);
    assert.ok(graph('2 days ago').validThrough);
  });
});

describe('blog structured data', () => {
  it('credits an organization as author', () => {
    const graph = buildBlogPostArticleStructuredData(blogData[0])['@graph'] as Record<string, Record<string, unknown>>[];
    assert.equal(graph[1].author['@type'], 'Organization');
  });
});

describe('site search', () => {
  it('indexes every product and blog post', () => {
    assert.equal(searchIndex.filter((r) => r.type === 'product').length, products.length);
    assert.equal(searchIndex.filter((r) => r.type === 'blog').length, blogData.length);
  });

  it('ranks exact product matches first', () => {
    assert.equal(searchSite('Serviso')[0].url, '/products/serviso');
    assert.equal(searchSite('my macros')[0].url, '/products/my-macros');
  });

  it('finds articles and ignores very short queries', () => {
    assert.ok(searchSite('log4shell').some((r) => r.type === 'blog'));
    assert.deepEqual(searchSite('a'), []);
  });
});
