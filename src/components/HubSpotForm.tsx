import { useState, useEffect, useRef, useCallback } from 'react';
import companyData from '../data/companyData.js';

interface HubSpotFormProps {
  formId: string;
  portalId: string;
  className?: string;
  onFormSubmitted?: () => void;
}

declare global {
  interface Window {
    hbspt: {
      forms: {
        create: (options: {
          portalId: string;
          formId: string;
          target: string;
          region?: string;
          onFormReady?: () => void;
          onFormSubmit?: () => void;
          onFormSubmitted?: () => void;
        }) => void;
      };
    };
  }
}

function waitForHbspt(timeout = 10000): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.hbspt?.forms) { resolve(); return; }
    const start = Date.now();
    const interval = setInterval(() => {
      if (window.hbspt?.forms) { clearInterval(interval); resolve(); }
      else if (Date.now() - start > timeout) { clearInterval(interval); reject(new Error('HubSpot timeout')); }
    }, 100);
  });
}

function loadHubSpotScript(): Promise<void> {
  if (window.hbspt?.forms) return Promise.resolve();
  if (!document.querySelector('script[src*="js.hsforms.net"]')) {
    const s = document.createElement('script');
    s.src = 'https://js.hsforms.net/forms/embed/v2.js';
    s.async = true;
    s.defer = true;
    document.head.appendChild(s);
  }
  return waitForHbspt();
}

const HubSpotForm = ({ formId, portalId, className = '', onFormSubmitted }: HubSpotFormProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const formRef = useRef<HTMLDivElement>(null);

  const createForm = useCallback(async () => {
    try {
      await loadHubSpotScript();
      if (!formRef.current) return;
      const containerId = `hubspot-form-${Date.now()}`;
      formRef.current.id = containerId;
      window.hbspt.forms.create({
        portalId,
        formId,
        target: `#${containerId}`,
        region: 'na1',
        onFormReady: () => { setIsLoaded(true); setHasError(false); },
        onFormSubmit: () => { /* intentionally empty */ },
        onFormSubmitted: () => { onFormSubmitted?.(); },
      });
    } catch {
      setHasError(true);
      setIsLoaded(false);
    }
  }, [formId, portalId, onFormSubmitted]);

  useEffect(() => {
    createForm();
    const ref = formRef.current;
    return () => { if (ref) ref.innerHTML = ''; };
  }, [createForm, retryCount]);

  if (hasError && retryCount < 3) {
    return (
      <div className="text-center p-4">
        <div
          className="rounded-lg p-4"
          role="alert"
          style={{ background: '#FFFBEB', border: '1px solid #FDE68A' }}
        >
          <p className="font-display font-semibold text-sm mb-1" style={{ color: '#92400E' }}>Form loading issue</p>
          <p className="font-body text-xs mb-3" style={{ color: '#78350F' }}>
            This may be caused by a network issue or ad blocker.
          </p>
          <button
            className="btn-primary text-xs"
            onClick={() => { setRetryCount(c => c + 1); setHasError(false); setIsLoaded(false); }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="text-center p-4">
        <div
          className="rounded-lg p-4"
          role="alert"
          style={{ background: '#FEF2F2', border: '1px solid #FECACA' }}
        >
          <p className="font-display font-semibold text-sm mb-1" style={{ color: '#991B1B' }}>Form unavailable</p>
          <p className="font-body text-xs mb-3" style={{ color: '#7F1D1D' }}>Please contact us directly:</p>
          <div className="flex flex-col gap-2">
            <a href={`mailto:${companyData.address.email}`} className="btn-primary text-xs">
              Email {companyData.address.email}
            </a>
            <a href={`tel:${companyData.address.phoneno}`} className="btn-ghost text-xs">
              Call {companyData.address.phoneno}
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`hubspot-form-container ${className}`}>
      {!isLoaded && (
        <div className="text-center p-8">
          <div
            className="w-8 h-8 rounded-full border-2 mx-auto mb-3 loading-spinner"
            style={{ borderColor: 'var(--c-border)', borderTopColor: 'var(--c-blue)' }}
          />
          <p className="font-body text-sm" style={{ color: 'var(--c-text-3)' }}>Loading contact form…</p>
        </div>
      )}
      <div className={`transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <div ref={formRef} className="w-full" />
      </div>
    </div>
  );
};

export default HubSpotForm;
