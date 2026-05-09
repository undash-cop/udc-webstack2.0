import { ArrowUpRight } from 'lucide-react';

export type AllianceEntry = {
  name: string;
  url?: string;
  logo?: string;
  blurb?: string;
  /** `square` = fixed square box; `wide` = wide landscape frame (default). */
  logoFrame?: 'square' | 'wide';
};

function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href);
}

/** About: rows — logos without boxed chrome; square vs wide keeps alignment only. */
export function AllianceAboutListItem({
  name,
  url,
  logo,
  blurb,
  logoFrame = 'wide',
}: AllianceEntry) {
  const hasBlurb = Boolean(blurb?.trim());
  const square = logoFrame === 'square';

  const body = (
    <div className="flex min-w-0 gap-4 sm:gap-6 sm:items-start">
      {logo ? (
        <div
          className={
            square
              ? 'flex h-16 w-16 shrink-0 items-center justify-center sm:h-[4.75rem] sm:w-[4.75rem]'
              : 'flex min-h-[3.25rem] w-[10rem] shrink-0 items-center justify-start sm:min-h-16 sm:w-[12rem]'
          }
        >
          <img
            src={logo}
            alt=""
            className={
              square
                ? 'max-h-full max-w-full object-contain object-center'
                : 'max-h-12 w-auto max-w-full object-contain object-center sm:max-h-14'
            }
            loading="lazy"
            decoding="async"
          />
        </div>
      ) : null}
      <div className="min-w-0 flex-1 pt-0.5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span className="font-display font-semibold text-base leading-snug sm:text-[1.0625rem]" style={{ color: 'var(--c-text-1)' }}>
            {name}
          </span>
          {url ? (
            <ArrowUpRight
              className="w-4 h-4 shrink-0 opacity-40 transition-opacity group-hover:opacity-100"
              style={{ color: 'var(--c-blue)' }}
              aria-hidden
            />
          ) : null}
        </div>
        {hasBlurb ? (
          <p className="font-body mt-2 text-sm leading-relaxed text-pretty sm:text-[15px]" style={{ color: 'var(--c-text-2)' }}>
            {blurb}
          </p>
        ) : null}
      </div>
    </div>
  );

  const rowPad = 'py-5 first:pt-0';

  if (url) {
    return (
      <li className={rowPad}>
        <a
          href={url}
          target={isExternalHref(url) ? '_blank' : undefined}
          rel={isExternalHref(url) ? 'noopener noreferrer' : undefined}
          className="group block rounded-lg px-2 py-2 -mx-2 transition-colors hover:bg-[var(--c-surface-2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--c-cyan)] focus-visible:ring-offset-2"
        >
          {body}
        </a>
      </li>
    );
  }

  return <li className={rowPad}>{body}</li>;
}
