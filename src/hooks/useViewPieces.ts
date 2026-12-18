import { useEffect, useMemo, useState } from 'react';
import { usePagination } from '@/hooks/usePagination';
import type { Products } from '@/types';

const PAGE_SIZE = 12;
export type ProductFilter = 'ALL' | string;

export function useViewPieces(products: Products) {
  const [activeFilter, setActiveFilter] = useState<ProductFilter>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase('es');
    return products.filter((product) => {
      const matchesType = activeFilter === 'ALL'
        || product.accessoryCategory?.id === activeFilter
        || (!product.accessoryCategory && product.type === activeFilter);
      const matchesName = !normalizedSearch || product.name.toLocaleLowerCase('es').includes(normalizedSearch);
      return matchesType && matchesName;
    });
  }, [activeFilter, products, searchTerm]);

  const pagination = usePagination(filteredProducts, PAGE_SIZE);

  const getFilterCount = (filter: ProductFilter) => {
    if (filter === 'ALL') return products.length;
    return products.filter((product) => product.accessoryCategory?.id === filter
      || (!product.accessoryCategory && product.type === filter)).length;
  };

  return {
    activeFilter,
    setActiveFilter,
    searchTerm,
    setSearchTerm,
    filteredProducts,
    visibleProducts: pagination.pageItems,
    currentPage: pagination.currentPage,
    pageCount: pagination.pageCount,
    setCurrentPage: pagination.setCurrentPage,
    getFilterCount,
  };
}
