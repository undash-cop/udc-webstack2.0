import { Title, Meta, Link, OpenGraph, TwitterCard, Schema } from 'react-meta-seo';
import { DEFAULT_OG_IMAGE, absolutizeOgImage, siteCanonical } from '../utils/seo';
import { useDropStaticCanonical } from '../hooks/useDropStaticCanonical';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: 'summary' | 'summary_large_image' | 'app' | 'player';
  structuredData?: Record<string, unknown>;
  noIndex?: boolean;
}

const SEOHead = ({
  title = "Undash-cop - Technology Solutions & Automation Services",
  description = "Software, cloud, and automation for startups and growing businesses. Proven delivery. Engineering-first. AI built into our products for reliability and outcomes.",
  keywords = "software, cloud, automation, AI, startups, founders, engineering, SaaS, production AI",
  canonicalUrl,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "website",
  twitterCard = "summary_large_image",
  structuredData,
  noIndex = false
}: SEOHeadProps) => {
  const clampText = (value: string, maxLength: number) =>
    value.length > maxLength ? `${value.slice(0, maxLength - 1).trimEnd()}…` : value;

  const fullTitle = title.includes("Undash-cop") ? title : `${title} | Undash-cop`;
  const optimizedTitle = clampText(fullTitle, 60);
  const optimizedDescription = clampText(description, 155);
  const currentUrl =
    canonicalUrl || (typeof window !== 'undefined' ? window.location.href : 'https://undash-cop.com/');
  const normalizeCanonical = (url: string) => {
    try {
      const parsed = new URL(url);
      parsed.search = '';
      parsed.hash = '';
      if (parsed.pathname.length > 1 && parsed.pathname.endsWith('/')) {
        parsed.pathname = parsed.pathname.slice(0, -1);
      }
      return parsed.toString();
    } catch {
      try {
        if (url.startsWith('/')) return siteCanonical(url);
      } catch { /* noop */ }
      return url;
    }
  };
  const canonical = normalizeCanonical(currentUrl);
  useDropStaticCanonical();
  const absoluteOgImage = absolutizeOgImage(ogImage);

  return (
    <>
      <Title>{fullTitle}</Title>

      <Meta name="description" content={optimizedDescription} />
      <Meta name="keywords" content={keywords} />
      <Meta name="author" content="Undash-cop" />
      <Meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
      <Meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <Meta name="robots" content={noIndex ? "noindex, nofollow" : "index, follow"} />

      <Link rel="canonical" href={canonical} />

      <OpenGraph
        title={optimizedTitle}
        description={optimizedDescription}
        type={ogType}
        url={canonical}
        image={absoluteOgImage}
        siteName="Undash-cop"
        locale="en_US"
      />

      <TwitterCard
        card={twitterCard}
        title={optimizedTitle}
        description={optimizedDescription}
        image={absoluteOgImage}
      />

      {structuredData && <Schema data={structuredData as never} />}
    </>
  );
};

export default SEOHead;
