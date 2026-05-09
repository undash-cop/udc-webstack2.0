import { Sparkles } from 'lucide-react';

interface AIBadgeProps {
  variant?: 'default' | 'subtle' | 'inline';
  size?: 'sm' | 'md';
  className?: string;
}

const AIBadge = ({ variant = 'default', size = 'sm', className = '' }: AIBadgeProps) => {
  const textSize = size === 'sm' ? 'text-[0.7rem]' : 'text-xs';
  const iconSize = size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5';

  const styles: React.CSSProperties =
    variant === 'default'
      ? { background: 'var(--c-blue-light)', color: 'var(--c-blue)', border: '1px solid rgba(26,111,232,0.2)', padding: '2px 8px', borderRadius: '999px' }
      : variant === 'subtle'
      ? { background: 'var(--c-surface-2)', color: 'var(--c-text-3)', border: '1px solid var(--c-border)', padding: '2px 6px', borderRadius: '6px' }
      : { color: 'var(--c-blue)' };

  return (
    <span className={`inline-flex items-center gap-1 font-body font-medium whitespace-nowrap ${textSize} ${className}`} style={styles}>
      <Sparkles className={`${iconSize} flex-shrink-0`} />
      <span>AI-powered</span>
    </span>
  );
};

export default AIBadge;
