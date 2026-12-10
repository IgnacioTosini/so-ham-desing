'use client';

import './_pagination.scss';

interface Props {
  currentPage: number;
  pageCount: number;
  pageSize: number;
  totalItems: number;
  itemLabel: string;
  onPageChange: (page: number) => void;
  variant?: 'shop' | 'admin';
}

export function Pagination({
  currentPage,
  pageCount,
  pageSize,
  totalItems,
  itemLabel,
  onPageChange,
  variant = 'shop',
}: Props) {
  const firstItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const lastItem = Math.min(currentPage * pageSize, totalItems);
  const pages: Array<number | 'ellipsis-start' | 'ellipsis-end'> = pageCount <= 7
    ? Array.from({ length: pageCount }, (_, index) => index + 1)
    : [
        1,
        ...(currentPage > 3 ? ['ellipsis-start' as const] : []),
        ...Array.from(
          { length: (currentPage <= 2 ? 4 : currentPage >= pageCount - 1 ? pageCount - 1 : currentPage + 1) - (currentPage <= 2 ? 2 : currentPage >= pageCount - 1 ? pageCount - 3 : currentPage - 1) + 1 },
          (_, index) => (currentPage <= 2 ? 2 : currentPage >= pageCount - 1 ? pageCount - 3 : currentPage - 1) + index
        ),
        ...(currentPage < pageCount - 2 ? ['ellipsis-end' as const] : []),
        pageCount,
      ];

  const goToPage = (page: number) => {
    if (page < 1 || page > pageCount) return;

    onPageChange(page);
    const shouldReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const target = document.querySelector<HTMLElement>('[data-pagination-scroll-target]');
        const targetTop = target
          ? Math.max(0, window.scrollY + target.getBoundingClientRect().top - 104)
          : 0;

        window.scrollTo({
          top: targetTop,
          behavior: shouldReduceMotion ? 'instant' : 'smooth',
        });
      });
    });
  };

  if (pageCount <= 1) return null;

  return (
    <nav className={`pagination pagination--${variant}`} aria-label={`Paginación de ${itemLabel}`}>
      <p className="paginationSummary" aria-live="polite">
        Mostrando {firstItem}–{lastItem} de {totalItems} {itemLabel}
      </p>
      <div className="paginationControls">
        <button type="button" onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} aria-label="Página anterior">
          Anterior
        </button>
        <div className="paginationPages" aria-label="Elegir página">
          {pages.map((page) => page === 'ellipsis-start' || page === 'ellipsis-end' ? (
            <span key={page} className="paginationEllipsis" aria-hidden="true">…</span>
          ) : (
            <button
              key={page}
              type="button"
              onClick={() => goToPage(page)}
              aria-current={page === currentPage ? 'page' : undefined}
              aria-label={`Página ${page}`}
              className={page === currentPage ? 'isActive' : ''}
            >
              {page}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => goToPage(currentPage + 1)} disabled={currentPage === pageCount} aria-label="Página siguiente">
          Siguiente
        </button>
      </div>
    </nav>
  );
}
