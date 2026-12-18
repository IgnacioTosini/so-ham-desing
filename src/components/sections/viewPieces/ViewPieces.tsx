"use client";

import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'motion/react';
import { Title } from '@/components/ui/Title/Title';
import { CompletedItem } from '@/components/ui/viewPieces/completedItem/CompletedItem';
import { Pagination } from '@/components/ui/pagination/Pagination';
import { useViewPieces, type ProductFilter } from '@/hooks/useViewPieces';
import type { Products } from '@/types';
import './_viewPieces.scss';

interface ViewPiecesProps {
  products: Products;
}

const pluralize = (name: string) => /[aeiouáéíóú]$/i.test(name)
  ? `${name}s`
  : `${name}es`;

export const ViewPieces = ({ products }: ViewPiecesProps) => {
  const filterOptions: Array<{ id: ProductFilter; label: string }> = [
    { id: 'ALL', label: 'Todas' },
    ...Array.from(new Map(products.flatMap((product) => product.accessoryCategory
      ? [[product.accessoryCategory.id, product.accessoryCategory] as const]
      : [])).values())
      .sort((a, b) => a.order - b.order)
      .map((type) => ({ id: type.id, label: pluralize(type.name) })),
  ];
  const {
    activeFilter,
    setActiveFilter,
    searchTerm,
    setSearchTerm,
    filteredProducts,
    visibleProducts,
    currentPage,
    pageCount,
    setCurrentPage,
    getFilterCount,
  } = useViewPieces(products);

  return (
    <div className='viewPieces' id='viewPieces' data-pagination-scroll-target>
      <MotionConfig reducedMotion="user">
        <div className='viewPiecesContainer'>
          <motion.div
            className="viewPiecesTitleMotion"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Title title={'Diseños ya hechos'} subTitle={'Piezas únicas, listas para encontrar a su persona.'} />
          </motion.div>
          <motion.div
            className="viewPiecesControls"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="viewPiecesFilters" role="tablist" aria-label="Filtrar piezas">
              {filterOptions.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter.id}
                  className={activeFilter === filter.id ? 'viewPiecesFilter isActive' : 'viewPiecesFilter'}
                  onClick={() => {
                    setActiveFilter(filter.id);
                    setCurrentPage(1);
                  }}
                >
                  <span>{filter.label}</span>
                  <strong>{getFilterCount(filter.id)}</strong>
                </button>
              ))}
            </div>
            <label className="viewPiecesSearch">
              <span>Buscar por nombre</span>
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => {
                  setSearchTerm(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Ej. Collar de cuarzo rosa"
                aria-label="Buscar diseños por nombre"
              />
            </label>
          </motion.div>
          <div className='viewPiecesItems' data-pagination-list>
            <LayoutGroup id="view-pieces-filter-results">
              <AnimatePresence mode="popLayout" initial={false}>
                {products.length === 0 ? (
                  <motion.div key="no-products" className="viewPiecesEmpty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <p>No hay piezas disponibles en este momento.</p>
                    <span>Cuando haya nuevos diseños, van a aparecer acá.</span>
                  </motion.div>
                ) : filteredProducts.length === 0 ? (
                  <motion.div key="no-results" className="viewPiecesEmpty" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
                    <p>No encontramos diseños con ese nombre.</p>
                    <span>Probá con otra búsqueda o elegí una categoría diferente.</span>
                  </motion.div>
                ) : (
                  visibleProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      className="viewPiecesCardMotion"
                      layout="position"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 18, scale: 0.97 }}
                      transition={{
                        opacity: { duration: 0.55 },
                        y: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                        scale: { duration: 0.55 },
                        layout: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                      }}
                    >
                      <CompletedItem item={product} />
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </LayoutGroup>
          </div>

          {filteredProducts.length > 0 && (
            <Pagination
              currentPage={currentPage}
              pageCount={pageCount}
              pageSize={12}
              totalItems={filteredProducts.length}
              itemLabel="diseños"
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </MotionConfig>
    </div>
  )
}
