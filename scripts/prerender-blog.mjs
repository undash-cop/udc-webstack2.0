/**
 * Prerender blog routes after `vite build`. Requires `node --import tsx` (see package.json).
 * tsx under Node can emit JSX that references `React`; mirror create-react-app SSR by exposing it globally.
 */
import React from 'react';

globalThis.React = React;

await import(new URL('../src/ssr/prerenderBlogRun.tsx', import.meta.url).href);
