'use client';

import { useEffect, useRef, useState } from 'react';
import type { Lang } from '@/lib/i18n';
import { formatNumber } from '@/lib/consulting';

type Props = { value: number; lang: Lang };

/** Counts up from zero when first seen. Without JavaScript or with reduced motion it shows the final figure. */
export function CountUp({ value, lang }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min(Math.max((now - start) / 1200, 0), 1);
          setShown(progress === 1 ? value : value * (1 - Math.pow(1 - progress, 3)));
          if (progress < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.5 }
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">{formatNumber(shown, lang)}</span>
      <span className="visually-hidden">{formatNumber(value, lang)}</span>
    </span>
  );
}
