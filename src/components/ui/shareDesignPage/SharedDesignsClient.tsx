'use client';

import { useRef } from 'react';
import { animatePreviewListPage } from '@/components/animations/gsap';
import { useGsapContext } from '@/hooks/useGsapContext';

interface Props {
  children: React.ReactNode;
}

export function SharedDesignsClient({ children }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGsapContext(containerRef, animatePreviewListPage);

  return <div ref={containerRef}>{children}</div>;
}
