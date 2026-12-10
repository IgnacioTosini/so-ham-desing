'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import type { Product } from '@/types';
import { useProductNavigation } from '@/components/providers/ProductNavigationProvider';

type NavigationProduct = Pick<Product, 'id' | 'name' | 'imageUrl'>;

interface LinkProps {
  product: NavigationProduct;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function ProductNavigationLink({ product, children, className, ariaLabel }: LinkProps) {
  const { navigateToProduct } = useProductNavigation();

  return (
    <Link
      href={`/piezas/${product.id}`}
      className={className}
      aria-label={ariaLabel}
      scroll={false}
      onNavigate={(event) => {
        event.preventDefault();
        navigateToProduct(product);
      }}
    >
      {children}
    </Link>
  );
}

interface ImageProps {
  product: NavigationProduct;
  className: string;
  alt?: string;
}

export function ProductNavigationImage({ product, className, alt }: ImageProps) {
  return (
    <motion.div className={className} layoutId={`product-image-${product.id}`}>
      <Image src={product.imageUrl} alt={alt ?? product.name} fill sizes="(max-width: 640px) 100vw, 360px" />
    </motion.div>
  );
}
