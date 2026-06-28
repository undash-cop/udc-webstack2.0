import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

const FORM_EMBED_SRC = 'https://app.undash-cop.com/forms/f/contact-us';

const UTM_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;

function buildEmbedSrc(searchParams: URLSearchParams): string {
  const hasUtm = UTM_PARAMS.some((key) => searchParams.has(key));
  if (!hasUtm) return FORM_EMBED_SRC;

  const url = new URL(FORM_EMBED_SRC);
  for (const key of UTM_PARAMS) {
    const value = searchParams.get(key);
    if (value) url.searchParams.set(key, value);
  }
  return url.toString();
}

const ContactFormEmbed = () => {
  const [searchParams] = useSearchParams();
  const src = useMemo(() => buildEmbedSrc(searchParams), [searchParams]);

  return (
    <section className="form-embed w-full max-w-[720px] mx-auto" aria-label="Contact Us">
      <iframe
        src={src}
        width="100%"
        height="720"
        style={{ border: 0 }}
        loading="lazy"
        title="Contact Us"
      />
    </section>
  );
};

export default ContactFormEmbed;
