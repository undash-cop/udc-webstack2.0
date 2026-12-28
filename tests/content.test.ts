import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import companyData from '../src/data/companyData.js';
import { blogData, getRelatedPosts, legacyBlogSlugs, resolveBlogPost } from '../src/data/blogData';
import { caseStudiesData, legacyCaseStudySlugs, resolveCaseStudy } from '../src/data/caseStudiesData';
import { buildResourceDocument, legacyResourceSlugs, resolveResource, resourceData } from '../src/data/resourceData';
import jobOpeningsData, { getJobByParam } from '../src/data/jobOpeningsData';
import { PRODUCT_CATEGORIES } from '../src/data/productMeta';
import { slugify } from '../src/utils/slug.js';
import { CONTENT_AS_OF, addDays, toISODate } from '../src/utils/contentClock.js';

const productSlugs = new Set(companyData.products.map((p) => slugify(p.name)));

describe('slugify', () => {
  it('matches the canonical product routes', () => {
    assert.equal(slugify('EUP Suite 2.0'), 'eup-suite-20');
    assert.equal(slugify('  Undash   Studio '), 'undash-studio');
  });
});

describe('content clock', () => {
  it('adds days in UTC', () => {
    assert.equal(toISODate(addDays('2026-12-28', 7)), '2027-01-04');
  });
});

describe('products', () => {
  it('has a category for every product', () => {
    for (const product of companyData.products) assert.ok(PRODUCT_CATEGORIES[product.name], product.name);
  });
});

const collections = [
  { name: 'blog', items: blogData, legacy: legacyBlogSlugs, resolve: resolveBlogPost },
  { name: 'case studies', items: caseStudiesData, legacy: legacyCaseStudySlugs, resolve: resolveCaseStudy },
  { name: 'resources', items: resourceData, legacy: legacyResourceSlugs, resolve: resolveResource },
];

for (const { name, items, legacy, resolve } of collections) {
  describe(name, () => {
    it('has unique slugs and titles', () => {
      assert.ok(items.length > 0);
      assert.equal(new Set(items.map((i) => i.slug)).size, items.length);
      assert.equal(new Set(items.map((i) => i.title)).size, items.length);
      assert.equal(new Set(items.map((i) => i.id)).size, items.length);
    });

    it('only publishes content dated on or before the content clock', () => {
      for (const item of items) assert.ok(new Date(item.publishedDate) <= CONTENT_AS_OF, item.slug);
    });

    it('resolves every legacy URL to a live item', () => {
      for (const [from, to] of Object.entries(legacy)) {
        assert.equal(resolve(from)?.slug, to, from);
      }
    });
  });
}

describe('blog posts', () => {
  it('uses the editorial team byline', () => {
    for (const post of blogData) {
      assert.equal(post.author, 'Undash-cop Team');
      assert.ok(!post.authorImage.includes('pravatar'));
    }
  });

  it('links only to existing products', () => {
    for (const post of blogData) {
      for (const [, slug] of post.content.matchAll(/href="\/products\/([^"]+)"/g)) {
        assert.ok(productSlugs.has(slug), `${post.slug} -> ${slug}`);
      }
    }
  });

  it('always offers related posts', () => {
    for (const post of blogData) {
      const related = getRelatedPosts(post.id, 3);
      assert.equal(related.length, 3);
      assert.ok(related.every((r) => r.id !== post.id));
    }
  });
});

describe('case study content', () => {
  it('has outcomes and valid product links', () => {
    for (const study of caseStudiesData) {
      assert.ok(study.results?.length, study.slug);
      if (study.productSlug) assert.ok(productSlugs.has(study.productSlug), study.productSlug);
    }
  });
});

describe('resource documents', () => {
  it('includes every section and reference in the download', () => {
    for (const resource of resourceData) {
      assert.equal(resource.fileType, 'MD');
      assert.ok(resource.sections.length >= 3, resource.slug);
      const doc = buildResourceDocument(resource);
      for (const section of resource.sections) assert.ok(doc.includes(`## ${section.heading}`));
      for (const source of resource.sources) assert.ok(doc.includes(source.url));
    }
  });
});

describe('fallback jobs', () => {
  it('resolves current and legacy slugs', () => {
    const job = jobOpeningsData[0];
    assert.equal(getJobByParam(job.slug)?.id, job.id);
    assert.equal(getJobByParam(job.slug.replace(/-2$/, ''))?.id, job.id);
    assert.equal(getJobByParam(String(job.id))?.id, job.id);
    assert.equal(getJobByParam('missing'), undefined);
  });
});
