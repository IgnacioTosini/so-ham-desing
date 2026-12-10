import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';

export function useGsapContext<T extends Element>(
  scopeRef: RefObject<T | null>,
  animate: (scope: T) => void,
) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const context = gsap.context(() => animate(scope), scope);
    return () => context.revert();
  }, [animate, scopeRef]);
}
