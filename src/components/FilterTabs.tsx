interface FilterOption { id: string; label: string; count?: number; color?: string; }
interface FilterTabsProps {
  options: FilterOption[];
  activeFilter: string;
  onFilterChange: (filterId: string) => void;
  className?: string;
}

const FilterTabs = ({ options, activeFilter, onFilterChange, className = '' }: FilterTabsProps) => {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {options.map(opt => {
        const isActive = activeFilter === opt.id;
        return (
          <button
            key={opt.id}
            onClick={() => onFilterChange(opt.id)}
            className="px-4 py-2 rounded-lg font-body text-sm font-medium transition-all duration-150 active:scale-[0.98]"
            style={{
              background: isActive ? 'var(--c-navy)' : 'var(--c-surface)',
              color: isActive ? '#ffffff' : 'var(--c-text-2)',
              border: `1px solid ${isActive ? 'var(--c-navy)' : 'var(--c-border)'}`,
            }}
          >
            {opt.label}
            {opt.count !== undefined && (
              <span className="ml-1.5 text-xs font-semibold" style={{ opacity: 0.7 }}>
                ({opt.count})
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default FilterTabs;
