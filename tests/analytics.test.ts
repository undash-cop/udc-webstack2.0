import { describe, it, before } from 'node:test';
import assert from 'node:assert/strict';

const storage = new Map<string, string>();
const scripts: { src: string }[] = [];
const fakeWindow = Object.assign(new EventTarget(), {
  location: { pathname: '/about', search: '', href: 'https://undash-cop.com/about' },
}) as unknown as Window & typeof globalThis;

let analytics: typeof import('../src/hooks/useAnalytics');

const setConsent = (value: boolean) => {
  storage.set('cookieConsent', JSON.stringify({ necessary: true, analytics: value }));
  fakeWindow.dispatchEvent(new Event('cookieConsentUpdated'));
};

describe('analytics consent', () => {
  before(async () => {
    Object.assign(globalThis, {
      window: fakeWindow,
      localStorage: { getItem: (k: string) => storage.get(k) ?? null },
      document: {
        title: 'About',
        createElement: () => ({ src: '' }),
        head: { appendChild: (el: { src: string }) => scripts.push(el) },
      },
    });
    analytics = await import('../src/hooks/useAnalytics');
  });

  it('does not load or track before consent', () => {
    analytics.initializeAnalytics();
    analytics.trackPageView('/about');
    analytics.trackEvent('click', 'button');
    analytics.trackContentView('blog', 'post');
    setConsent(false);
    analytics.trackPageView('/about');
    assert.equal(scripts.length, 0);
    assert.equal(fakeWindow.dataLayer, undefined);
  });

  it('loads once consent is given and records a page view', () => {
    setConsent(true);
    assert.equal(scripts.length, 1);
    const events = fakeWindow.dataLayer.map((entry) => Array.from(entry as ArrayLike<unknown>));
    assert.ok(events.some(([kind, name]) => kind === 'event' && name === 'page_view'));
  });

  it('stops tracking when consent is withdrawn', () => {
    setConsent(false);
    const before = fakeWindow.dataLayer.length;
    analytics.trackPageView('/contact');
    analytics.trackEvent('click', 'button');
    analytics.trackContentView('blog', 'post');
    assert.equal(fakeWindow.dataLayer.length, before);
  });
});
