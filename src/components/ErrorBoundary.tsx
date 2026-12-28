import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = { children: ReactNode; resetKey?: string };
type State = { error: Error | null };

const RELOAD_KEY = 'chunkReloadAt';

function isChunkLoadError(error: Error): boolean {
  return /dynamically imported module|Importing a module script failed|error loading dynamically imported module|Unable to preload CSS|Loading chunk/i.test(error.message);
}

class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Page failed to render', error, info.componentStack);
    // A stale tab after a deploy can request chunks that no longer exist; reload once.
    if (isChunkLoadError(error)) {
      try {
        const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
        if (Date.now() - last > 60_000) {
          sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
          window.location.reload();
        }
      } catch {
        /* Storage unavailable: show the fallback. */
      }
    }
  }

  componentDidUpdate(prev: Props) {
    if (this.state.error && prev.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div role="alert" className="min-h-[60vh] flex items-center justify-center px-6 py-24" style={{ background: 'var(--c-bg)' }}>
        <div className="text-center max-w-md">
          <h1 className="font-display font-bold text-2xl mb-3" style={{ color: 'var(--c-text-1)' }}>
            Something went wrong
          </h1>
          <p className="font-body text-sm mb-6" style={{ color: 'var(--c-text-2)' }}>
            This page could not be loaded. Reloading usually fixes it.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" className="btn-primary px-5 py-2.5" onClick={() => window.location.reload()}>
              Reload page
            </button>
            <a href="/" className="px-5 py-2.5 rounded-lg font-body text-sm font-medium" style={{ border: '1px solid var(--c-border)', color: 'var(--c-text-1)' }}>
              Go to homepage
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
