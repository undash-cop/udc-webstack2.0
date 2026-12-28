import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { lazy, Suspense, memo, useEffect } from 'react';
import { Schema } from 'react-meta-seo';
import { ToastProvider } from './contexts/ToastContext';
import LazyToaster from './components/LazyToaster';
import Layout from './layouts/Layout';
import ScrollToTop from './components/ScrollToTop';
import { initializeAnalytics, useAnalytics } from './hooks/useAnalytics';
import BlogPost from './pages/BlogPost';
import ErrorBoundary from './components/ErrorBoundary';
// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Blog = lazy(() => import('./pages/Blog'));
const CaseStudies = lazy(() => import('./pages/CaseStudies'));
const CaseStudyDetail = lazy(() => import('./pages/CaseStudyDetail'));
const Careers = lazy(() => import('./pages/Careers'));
const ApplyJob = lazy(() => import('./pages/ApplyJob'));
const SendResume = lazy(() => import('./pages/SendResume'));
const JobDetails = lazy(() => import('./pages/JobDetails'));
const Support = lazy(() => import('./pages/Support'));
const Status = lazy(() => import('./pages/Status'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions'));
const RefundPolicy = lazy(() => import('./pages/RefundPolicy'));
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'));
const ResourceCenter = lazy(() => import('./pages/ResourceCenter'));
const ResourceDetail = lazy(() => import('./pages/ResourceDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));
const AICapabilities = lazy(() => import('./pages/AICapabilities'));
const BookDemo = lazy(() => import('./pages/BookDemo'));

// Optimized loading component
const LoadingSpinner = memo(() => (
  <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--c-bg)' }}>
    <div className="flex flex-col items-center gap-4">
      <img
        src="/logo-64.webp"
        alt="Undash-Cop loading"
        className="w-24 h-24 object-contain"
        width={96}
        height={96}
        loading="eager"
        decoding="async"
      />
      <div className="w-8 h-8 rounded-full loading-spinner" />
    </div>
  </div>
));

const AnalyticsTracker = () => {
  useAnalytics();
  return null;
};

const GlobalStructuredData = () => (
  <Schema
    data={{
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Undash-cop",
      "url": "https://undash-cop.com",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://undash-cop.com/blog?search={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    } as never}
  />
);

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  /** Node / prerender: avoid `opacity:0` first paint. */
  const disableEntryMotion = typeof window === 'undefined';
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={disableEntryMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
      >
        <ErrorBoundary resetKey={location.pathname}>{children}</ErrorBoundary>
      </motion.div>
    </AnimatePresence>
  );
};

export type AppRoutesTreeProps = {
  includeAnalytics?: boolean;
};

/** Router body shared by the browser app and SSR prerender (wrap with BrowserRouter / StaticRouter). */
export function AppRoutesTree({ includeAnalytics = true }: AppRoutesTreeProps) {
  return (
    <>
      <GlobalStructuredData />
      {includeAnalytics ? <AnalyticsTracker /> : null}
      <ScrollToTop />
      <Layout>
        <Suspense fallback={<LoadingSpinner />}>
          <PageTransition>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:productId" element={<ProductDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/book-demo" element={<BookDemo />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/apply/:slug" element={<ApplyJob />} />
              <Route path="/send-resume" element={<SendResume />} />
              <Route path="/job/:slug" element={<JobDetails />} />
              <Route path="/support" element={<Support />} />
              <Route path="/status" element={<Status />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/cookies" element={<CookiePolicy />} />
              <Route path="/resources" element={<ResourceCenter />} />
              <Route path="/resources/:slug" element={<ResourceDetail />} />
              <Route path="/ai" element={<AICapabilities />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </Suspense>
      </Layout>
      <LazyToaster />
    </>
  );
}

function App() {
  useEffect(() => {
    initializeAnalytics();
  }, []);

  return (
    <ErrorBoundary>
      <ToastProvider>
        <Router>
          <AppRoutesTree />
        </Router>
      </ToastProvider>
    </ErrorBoundary>
  );
}

export default App;