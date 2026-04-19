import { useEffect, useRef, useCallback } from 'react';

/**
 * Infinite scroll hook using IntersectionObserver.
 * Calls `onLoadMore` when the sentinel element enters the viewport.
 */
export function useInfiniteScroll(onLoadMore, { hasMore = true, isLoading = false } = {}) {
  const sentinelRef = useRef(null);

  const handleIntersect = useCallback(
    (entries) => {
      const [entry] = entries;
      if (entry.isIntersecting && hasMore && !isLoading) {
        onLoadMore();
      }
    },
    [onLoadMore, hasMore, isLoading]
  );

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: '200px',
      threshold: 0,
    });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [handleIntersect]);

  return sentinelRef;
}
