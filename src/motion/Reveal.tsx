'use client';
/**
 * Marks its children to arrive once, as they come into view, and then stay
 * still. The children stay server-rendered; this only adds a ref.
 */
import { useCallback, type ReactNode } from 'react';
import { trackReveal } from './director';

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useCallback((el: HTMLDivElement | null) => (el ? trackReveal(el) : undefined), []);
  return (
    <div ref={ref} className={className} data-reveal="">
      {children}
    </div>
  );
}
