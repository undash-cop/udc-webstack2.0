import { CheckCircle, TrendingUp } from 'lucide-react';

interface ProductionStatusProps {
  status?: 'production' | 'stable' | 'evolving';
  label?: string;
  showIcon?: boolean;
  className?: string;
}

const ProductionStatus = ({ status = 'production', label, showIcon = true, className = '' }: ProductionStatusProps) => {
  const config = {
    production: { label: 'In Production', Icon: CheckCircle, style: { background: '#F0FDF4', color: '#16A34A', border: '1px solid #BBF7D0' } },
    stable:     { label: 'Stable',         Icon: CheckCircle, style: { background: '#F0FDF4', color: '#16A34A', border: '1px solid #BBF7D0' } },
    evolving:   { label: 'Beta',           Icon: TrendingUp,  style: { background: 'var(--c-blue-light)', color: 'var(--c-blue)', border: '1px solid rgba(26,111,232,0.2)' } },
  }[status];

  const { Icon } = config;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-body text-xs font-medium whitespace-nowrap ${className}`} style={config.style}>
      {showIcon && <Icon className="w-3 h-3 flex-shrink-0" />}
      <span>{label ?? config.label}</span>
    </span>
  );
};

export default ProductionStatus;
