import { lazy, Suspense } from 'react';

const Toaster = lazy(() => import('react-hot-toast').then(module => ({ default: module.Toaster })));

const LazyToaster = () => (
  <Suspense fallback={null}>
    <Toaster
      position="bottom-right"
      reverseOrder={false}
      toastOptions={{
        style: {
          background: 'var(--c-surface)',
          color: 'var(--c-text-1)',
          border: '1px solid var(--c-border)',
          borderRadius: '0.5rem',
          fontFamily: '"Inter", sans-serif',
          fontSize: '0.875rem',
          padding: '0.75rem 1rem',
          boxShadow: '0 8px 24px rgba(15,42,74,0.12)',
        },
        success: { iconTheme: { primary: '#16A34A', secondary: '#F0FDF4' } },
        error: { iconTheme: { primary: '#DC2626', secondary: '#FEF2F2' } },
      }}
    />
  </Suspense>
);

export default LazyToaster;
