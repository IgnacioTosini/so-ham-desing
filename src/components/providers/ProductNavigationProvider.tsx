'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'motion/react';
import type { Product } from '@/types';
import './_productNavigation.scss';

type NavigationProduct = Pick<Product, 'id' | 'name' | 'imageUrl'>;
interface ProductNavigationContextValue {
  navigateToProduct: (product: NavigationProduct) => void;
  markProductReady: (productId: string) => void;
}

const ProductNavigationContext = createContext<ProductNavigationContextValue | null>(null);
const MIN_TRANSITION_MS = 2500;
const NAVIGATION_TIMEOUT_MS = 18000;

export function ProductNavigationProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [pendingProduct, setPendingProduct] = useState<NavigationProduct | null>(null);
  const [readyProductId, setReadyProductId] = useState<string | null>(null);
  const [hasNavigationError, setHasNavigationError] = useState(false);
  const pendingPath = useRef<string | null>(null);
  const originPath = useRef<string | null>(null);
  const startedAt = useRef(0);
  const navigationLocked = useRef(false);
  const fallbackTimer = useRef<number | null>(null);

  const finishNavigation = useCallback(() => {
    if (fallbackTimer.current !== null) window.clearTimeout(fallbackTimer.current);
    fallbackTimer.current = null;
    pendingPath.current = null;
    originPath.current = null;
    navigationLocked.current = false;
    setPendingProduct(null);
    setReadyProductId(null);
    setHasNavigationError(false);
  }, []);

  const navigateToProduct = useCallback((product: NavigationProduct) => {
    if (navigationLocked.current) return;

    const href = `/piezas/${product.id}`;
    navigationLocked.current = true;
    pendingPath.current = href;
    originPath.current = pathname;
    startedAt.current = Date.now();
    setReadyProductId(null);
    setHasNavigationError(false);
    setPendingProduct(product);
    fallbackTimer.current = window.setTimeout(() => setHasNavigationError(true), NAVIGATION_TIMEOUT_MS);
    router.push(href, { scroll: false });
  }, [pathname, router]);

  const markProductReady = useCallback((productId: string) => {
    setReadyProductId(productId);
  }, []);

  useEffect(() => {
    if (!pendingProduct) return;

    if (pathname !== pendingPath.current) {
      if (pathname !== originPath.current) finishNavigation();
      return;
    }
    if (readyProductId !== pendingProduct.id) return;

    const remainingTime = Math.max(0, MIN_TRANSITION_MS - (Date.now() - startedAt.current));
    const timer = window.setTimeout(finishNavigation, remainingTime);
    return () => window.clearTimeout(timer);
  }, [finishNavigation, pathname, pendingProduct, readyProductId]);

  useEffect(() => {
    if (!pendingProduct) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [pendingProduct]);

  useEffect(() => () => {
    if (fallbackTimer.current !== null) window.clearTimeout(fallbackTimer.current);
  }, []);

  return (
    <ProductNavigationContext.Provider value={{ navigateToProduct, markProductReady }}>
      <MotionConfig reducedMotion="user">
        <LayoutGroup id="product-navigation">
          {children}
          <AnimatePresence>
            {pendingProduct && (
              <motion.div
                key={pendingProduct.id}
                className="productNavigationOverlay"
                role="status"
                aria-live="polite"
                aria-label={`Abriendo ${pendingProduct.name}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
              >
                <motion.div
                  className="productNavigationImage"
                    layoutId={`product-image-${pendingProduct.id}`}
                    transition={{ type: 'spring', stiffness: 190, damping: 25 }}
                  >
                    <Image src={pendingProduct.imageUrl} alt="" fill sizes="100vw" priority />
                  </motion.div>
                <div className="productNavigationScrim" />
                <motion.div
                  className="productNavigationContent"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ type: 'spring', stiffness: 240, damping: 26 }}
                >
                  <div className="productNavigationInfo">
                    <span className="productNavigationEyebrow">So Ham by Pato</span>
                    <h2>{pendingProduct.name}</h2>
                    {hasNavigationError ? (
                      <div className="productNavigationError">
                        <p>No pudimos cargar el producto.</p>
                        <div>
                          <button type="button" onClick={() => {
                            setHasNavigationError(false);
                            setReadyProductId(null);
                            startedAt.current = Date.now();
                            fallbackTimer.current = window.setTimeout(() => setHasNavigationError(true), NAVIGATION_TIMEOUT_MS);
                            router.refresh();
                          }}>
                            Reintentar
                          </button>
                          <button type="button" onClick={() => {
                            finishNavigation();
                            router.push('/#viewPieces');
                          }}>
                            Volver a piezas
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="productNavigationLoading">
                        <span className="productNavigationSpinner" aria-hidden="true" />
                        <span>Preparando tu pieza…</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </LayoutGroup>
      </MotionConfig>
    </ProductNavigationContext.Provider>
  );
}

export function useProductNavigation() {
  const productNavigation = useContext(ProductNavigationContext);
  if (!productNavigation) {
    throw new Error('useProductNavigation debe usarse dentro de ProductNavigationProvider.');
  }
  return productNavigation;
}
