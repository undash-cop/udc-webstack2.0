import { useState } from 'react';

/** Reveals a list in pages; resets whenever `resetKey` changes. */
export function useLoadMore<T>(items: T[], pageSize: number, resetKey: string) {
  const [state, setState] = useState({ key: resetKey, count: pageSize });
  const count = state.key === resetKey ? state.count : pageSize;
  return {
    visible: items.slice(0, count),
    shown: Math.min(count, items.length),
    total: items.length,
    hasMore: count < items.length,
    loadMore: () => setState({ key: resetKey, count: count + pageSize }),
  };
}
