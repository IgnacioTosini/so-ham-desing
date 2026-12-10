'use client';

import { Children, useMemo } from 'react';
import type { ReactNode } from 'react';
import { usePagination } from '@/hooks/usePagination';
import { Pagination } from './Pagination';

interface Props {
  children: ReactNode;
  className: string;
  itemLabel: string;
  pageSize?: number;
}

export function PaginatedGrid({ children, className, itemLabel, pageSize = 12 }: Props) {
  const items = useMemo(() => Children.toArray(children), [children]);
  const { currentPage, pageCount, pageItems, setCurrentPage, totalItems } = usePagination(items, pageSize);

  return (
    <>
      <div className={className} data-pagination-list>
        {pageItems}
      </div>
      <Pagination
        currentPage={currentPage}
        pageCount={pageCount}
        pageSize={pageSize}
        totalItems={totalItems}
        itemLabel={itemLabel}
        onPageChange={setCurrentPage}
        variant="admin"
      />
    </>
  );
}
