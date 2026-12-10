import { useEffect, useMemo, useState } from 'react';

export function usePagination<T>(items: T[], pageSize = 12) {
  const [currentPage, setCurrentPage] = useState(1);
  const pageCount = Math.ceil(items.length / pageSize);
  const safePage = Math.min(currentPage, Math.max(pageCount, 1));
  const pageItems = useMemo(
    () => items.slice((safePage - 1) * pageSize, safePage * pageSize),
    [items, pageSize, safePage]
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [items]);

  useEffect(() => {
    if (currentPage !== safePage) setCurrentPage(safePage);
  }, [currentPage, safePage]);

  return {
    currentPage: safePage,
    pageCount,
    pageItems,
    setCurrentPage,
    pageSize,
    totalItems: items.length,
  };
}
