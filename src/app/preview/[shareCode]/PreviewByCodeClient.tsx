'use client';

import { useRef } from 'react';
import { animatePreviewDetailPage } from '@/components/animations/gsap';
import { useGsapContext } from '@/hooks/useGsapContext';

interface Props {
  children: React.ReactNode;
}

export function PreviewByCodeClient({ children }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGsapContext(containerRef, animatePreviewDetailPage);

  return <div ref={containerRef}>{children}</div>;
}
