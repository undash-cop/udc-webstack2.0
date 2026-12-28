type LoadMoreProps = {
  shown: number;
  total: number;
  hasMore: boolean;
  onLoadMore: () => void;
  label: string;
};

const LoadMore = ({ shown, total, hasMore, onLoadMore, label }: LoadMoreProps) => {
  if (total === 0) return null;
  return (
    <div className="mt-10 flex flex-col items-center gap-3">
      <p className="font-mono text-xs" style={{ color: 'var(--c-text-3)' }} aria-live="polite">
        Showing {shown} of {total} {label}
      </p>
      {hasMore && (
        <button type="button" onClick={onLoadMore} className="btn-primary px-6 py-3">
          Load more {label}
        </button>
      )}
    </div>
  );
};

export default LoadMore;
