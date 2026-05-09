import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import CookieConsent from '../components/CookieConsent';
import ScrollProgress from '../components/ScrollProgress';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="relative min-h-screen flex flex-col" style={{ background: 'var(--c-bg)' }}>
      <ScrollProgress />
      <Header />
      {/* pt-16 to offset fixed header */}
      <main className="flex-grow pt-[var(--site-header-height)]">
        {children}
      </main>
      <Footer />
      <CookieConsent />
    </div>
  );
};

export default Layout;
