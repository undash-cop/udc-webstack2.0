import { createElement, useEffect, useCallback, useState } from 'react';
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
  onClose: (id: string) => void;
}

const ICON_MAP = {
  success: createElement(CheckCircle, { className: 'h-5 w-5 text-green-600' }),
  error: createElement(AlertTriangle, { className: 'h-5 w-5 text-red-600' }),
  warning: createElement(AlertTriangle, { className: 'h-5 w-5 text-amber-600' }),
  info: createElement(Info, { className: 'h-5 w-5 text-blue-600' }),
};

const BG_MAP = {
  success: { background: '#F0FDF4', border: '1px solid #BBF7D0' },
  error:   { background: '#FEF2F2', border: '1px solid #FECACA' },
  warning: { background: '#FFFBEB', border: '1px solid #FDE68A' },
  info:    { background: 'var(--c-blue-light)', border: '1px solid rgba(26,111,232,0.2)' },
};

const Toast = ({ id, type, title, message, duration = 5000, onClose }: ToastProps) => {
  const [visible, setVisible] = useState(false);

  const handleClose = useCallback(() => {
    setVisible(false);
    setTimeout(() => onClose(id), 300);
  }, [id, onClose]);

  useEffect(() => {
    const show = setTimeout(() => setVisible(true), 50);
    const hide = setTimeout(handleClose, duration);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, [duration, handleClose]);

  return (
    <div
      className="relative w-full max-w-sm rounded-xl p-4 transition-all duration-300 shadow-nav"
      style={{
        ...BG_MAP[type],
        transform: visible ? 'translateX(0)' : 'translateX(100%)',
        opacity: visible ? 1 : 0,
      }}
      role="alert"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">{ICON_MAP[type]}</div>
        <div className="flex-1 min-w-0">
          <p className="font-body font-semibold text-sm" style={{ color: 'var(--c-text-1)' }}>{title}</p>
          {message && <p className="mt-0.5 font-body text-xs" style={{ color: 'var(--c-text-2)' }}>{message}</p>}
        </div>
        <button
          onClick={handleClose}
          className="flex-shrink-0 p-1 rounded transition-colors"
          style={{ color: 'var(--c-text-3)' }}
          onMouseOver={e => (e.currentTarget.style.color = 'var(--c-text-1)')}
          onMouseOut={e => (e.currentTarget.style.color = 'var(--c-text-3)')}
          aria-label="Close notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
