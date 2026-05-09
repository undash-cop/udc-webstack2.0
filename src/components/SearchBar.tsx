import { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  suggestions?: string[];
  className?: string;
}

const SearchBar = ({ placeholder = 'Search...', onSearch, suggestions = [], className = '' }: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (query.length > 0) {
      const filtered = suggestions.filter(s => s.toLowerCase().includes(query.toLowerCase()));
      setFilteredSuggestions(filtered);
      setIsOpen(filtered.length > 0);
    } else {
      setFilteredSuggestions([]);
      setIsOpen(false);
    }
  }, [query, suggestions]);

  const handleSearch = (q: string) => { setQuery(q); setIsOpen(false); onSearch?.(q); };
  const handleKeyDown = (e: React.KeyboardEvent) => { if (e.key === 'Escape') { setIsOpen(false); inputRef.current?.blur(); } };

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--c-text-3)' }} />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => { setQuery(e.target.value); onSearch?.(e.target.value); }}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsOpen(filteredSuggestions.length > 0)}
          placeholder={placeholder}
          className="w-full pl-10 pr-9 py-2.5 rounded-lg font-body text-sm outline-none transition-all duration-150"
          style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', color: 'var(--c-text-1)' }}
          onFocusCapture={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-blue)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 3px rgba(26,111,232,0.10)'; }}
          onBlurCapture={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
        />
        {query && (
          <button onClick={() => { setQuery(''); setIsOpen(false); onSearch?.(''); }} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--c-text-3)' }}>
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      {isOpen && filteredSuggestions.length > 0 && (
        <div className="absolute z-50 w-full mt-1 rounded-lg overflow-hidden" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', boxShadow: '0 8px 24px rgba(15,42,74,0.10)' }}>
          {filteredSuggestions.map((s, i) => (
            <button key={i} onClick={() => handleSearch(s)} className="w-full px-4 py-2.5 text-left font-body text-sm transition-colors duration-100" style={{ color: 'var(--c-text-2)' }}
              onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-surface-2)'; (e.currentTarget as HTMLElement).style.color = 'var(--c-navy)'; }}
              onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'var(--c-text-2)'; }}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
