import companyData from '../data/companyData.js';
import { SITE_ORIGIN, siteCanonical } from './seo';

export interface ContactFaqItem {
  q: string;
  a: string;
}

const orgName = 'Undash-cop Private Limited';

function telInternational(): string {
  return companyData.address.phoneno.replace(/\s/g, '');
}

function normalizeSocialUrl(raw: string | undefined): string | null {
  const t = raw?.trim();
  if (!t || t === '#' || t.toLowerCase().startsWith('javascript:')) return null;

  let href = t;
  if (href.startsWith('//')) href = `https:${href}`;
  else if (!/^https?:\/\//i.test(href)) href = `https://${href}`;

  try {
    const u = new URL(href);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    if (u.hostname === 'localhost' || u.hostname.endsWith('.example')) return null;
    return u.toString();
  } catch {
    return null;
  }
}

/** Deduped, validated https profile URLs for JSON-LD sameAs */
export function sameAsLinks(): string[] {
  const { facebook, twitter, linkedin, instagram } = companyData.address;
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of [facebook, twitter, linkedin, instagram]) {
    const n = normalizeSocialUrl(raw);
    if (n && !seen.has(n)) {
      seen.add(n);
      out.push(n);
    }
  }
  return out;
}

/**
 * JSON-LD for /contact: ContactPage + FAQPage (same URL), two LocalBusiness nodes, WebSite.
 */
export function buildContactPageStructuredData(faqs: readonly ContactFaqItem[]): Record<string, unknown> {
  const pageUrl = siteCanonical('/contact');
  const tel = telInternational();
  const sameAs = sameAsLinks();

  const faqEntities = faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: f.a,
    },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        name: 'Undash-cop',
        url: SITE_ORIGIN,
      },
      {
        '@type': ['ContactPage', 'FAQPage'],
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Contact Undash-cop',
        description:
          'Work with our experts — get in touch to discuss software, cloud, automation, and AI-driven products. Hoskote & Bengaluru, India.',
        inLanguage: 'en-US',
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        mainEntity: faqEntities,
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${pageUrl}#location-hq`,
        name: `${orgName} — Headquarters`,
        image: `${SITE_ORIGIN}/logo.png`,
        url: SITE_ORIGIN,
        telephone: tel,
        email: companyData.address.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: companyData.address.headQuarters,
          addressLocality: 'Hoskote',
          addressRegion: 'Karnataka',
          postalCode: '562114',
          addressCountry: 'IN',
        },
        hasMap: companyData.address.mapLink,
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${pageUrl}#location-dev`,
        name: `${orgName} — Development Office`,
        image: `${SITE_ORIGIN}/logo.png`,
        url: SITE_ORIGIN,
        telephone: tel,
        email: companyData.address.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: companyData.address.devOffice,
          addressLocality: 'Bengaluru',
          addressRegion: 'Karnataka',
          postalCode: '560048',
          addressCountry: 'IN',
        },
        hasMap: companyData.address.mapLinkDevOffice,
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
    ],
  };
}
