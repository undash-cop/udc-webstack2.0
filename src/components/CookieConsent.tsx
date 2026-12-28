import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Settings, Check } from 'lucide-react';

interface CookiePreferences { necessary: boolean; analytics: boolean; }

const DEFAULT_PREFERENCES: CookiePreferences = { necessary: true, analytics: false };

const readPreferences = (): CookiePreferences | null => {
  try {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) return null;
    const stored = JSON.parse(consent) as Partial<CookiePreferences>;
    return { necessary: true, analytics: stored.analytics === true };
  } catch {
    return null;
  }
};

const Toggle = ({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) => (
  <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={onChange} className="relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-150 flex-shrink-0" style={{ background: checked ? 'var(--c-blue)' : 'var(--c-border-2)' }}>
    <span className="inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform duration-150" style={{ transform: `translateX(${checked ? '18px' : '2px'})` }} />
  </button>
);

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>(DEFAULT_PREFERENCES);

  useEffect(() => {
    const stored = readPreferences();
    if (!stored) setIsVisible(true);
    else setPreferences(stored);

    const reopen = () => {
      setPreferences(readPreferences() ?? DEFAULT_PREFERENCES);
      setShowPreferences(true);
      setIsVisible(true);
    };
    window.addEventListener('openCookiePreferences', reopen);
    return () => window.removeEventListener('openCookiePreferences', reopen);
  }, []);

  const save = (prefs: CookiePreferences) => {
    setPreferences(prefs);
    try {
      localStorage.setItem('cookieConsent', JSON.stringify(prefs));
    } catch {
      /* Storage unavailable: analytics stays off. */
    }
    setIsVisible(false);
    setShowPreferences(false);
    // Notify analytics system that consent has changed
    window.dispatchEvent(new Event('cookieConsentUpdated'));
  };
  const closePreferences = () => {
    setShowPreferences(false);
    const stored = readPreferences();
    if (stored) {
      setPreferences(stored);
      setIsVisible(false);
    }
  };
  const handleAcceptAll = () => save({ necessary: true, analytics: true });
  const handleRejectAll = () => save({ necessary: true, analytics: false });
  const handleSavePreferences = () => save(preferences);
  const handleChange = (key: keyof CookiePreferences) => { if (key === 'necessary') return; setPreferences(p => ({ ...p, [key]: !p[key] })); };

  const cookieTypes = [
    { key: 'necessary' as const, title: 'Necessary', description: 'Remembers your cookie choice and keeps the website working.', locked: true },
    { key: 'analytics' as const, title: 'Analytics', description: 'Help us understand how visitors interact with our website.', locked: false },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-white"
          style={{ borderTop: '1px solid var(--c-border)', boxShadow: '0 -4px 24px rgba(15,42,74,0.10)' }}
        >
          <div className="container-custom py-4">
            {!showPreferences ? (
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-sm mb-1" style={{ color: 'var(--c-text-1)' }}>We use cookies</h3>
                  <p className="font-body text-xs" style={{ color: 'var(--c-text-2)' }}>We use optional analytics cookies to understand how visitors use this site. By clicking "Accept All", you consent to analytics cookies.</p>
                </div>
                <div className="flex flex-wrap gap-2 flex-shrink-0">
                  <button onClick={() => setShowPreferences(true)} className="flex items-center gap-1.5 px-3 py-2 rounded-lg font-body text-xs font-medium transition-colors duration-150" style={{ color: 'var(--c-text-2)' }}
                    onMouseOver={e => (e.currentTarget.style.color = 'var(--c-navy)')} onMouseOut={e => (e.currentTarget.style.color = 'var(--c-text-2)')}>
                    <Settings className="w-3.5 h-3.5" /> Customize
                  </button>
                  <button onClick={handleRejectAll} className="px-3 py-2 rounded-lg font-body text-xs font-medium transition-colors duration-150" style={{ border: '1px solid var(--c-border)', color: 'var(--c-text-2)' }}
                    onMouseOver={e => (e.currentTarget.style.borderColor = 'var(--c-navy)')} onMouseOut={e => (e.currentTarget.style.borderColor = 'var(--c-border)')}>
                    Reject All
                  </button>
                  <button onClick={handleAcceptAll} className="btn-primary px-3 py-2 text-xs">Accept All</button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold text-sm" style={{ color: 'var(--c-text-1)' }}>Cookie Preferences</h3>
                  <button onClick={closePreferences} aria-label="Close cookie preferences" style={{ color: 'var(--c-text-3)' }}><X className="w-4 h-4" /></button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                  {cookieTypes.map(({ key, title, description, locked }) => (
                    <div key={key} className="flex items-start justify-between gap-3 p-3 rounded-lg" style={{ background: 'var(--c-surface-2)', border: '1px solid var(--c-border)' }}>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-body font-semibold text-xs" style={{ color: 'var(--c-text-1)' }}>{title}</h4>
                        <p className="font-body text-xs" style={{ color: 'var(--c-text-3)' }}>{description}</p>
                      </div>
                      {locked ? <Check className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--c-success)' }} /> : <Toggle checked={preferences[key]} onChange={() => handleChange(key)} label={`${title} cookies`} />}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={handleRejectAll} className="px-3 py-2 rounded-lg font-body text-xs font-medium" style={{ border: '1px solid var(--c-border)', color: 'var(--c-text-2)' }}>Reject All</button>
                  <button onClick={handleSavePreferences} className="btn-primary px-3 py-2 text-xs">Save Preferences</button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
