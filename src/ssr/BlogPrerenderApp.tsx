import type { ReactElement } from 'react';
import { createElement } from 'react';
import { StaticRouter } from 'react-router-dom';
import { ToastProvider } from '../contexts/ToastContext';
import { AppRoutesTree } from '../App';

/** Same shell as production, minus analytics, for StaticRouter SSR. */
export default function BlogPrerenderApp({
  location,
}: {
  location: string;
}): ReactElement {
  return createElement(
    ToastProvider,
    null,
    createElement(
      StaticRouter,
      { location },
      createElement(AppRoutesTree, { includeAnalytics: false }),
    ),
  );
}
