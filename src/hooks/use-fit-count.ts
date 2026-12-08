"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Measures the list viewport and returns how many fixed-height rows fit.
 * On auto-height layouts (mobile) it simply returns the full total.
 */
export function useFitCount(total: number, rowHeight: number) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [fit, setFit] = useState(total);

  const measure = useCallback(() => {
    const element = ref.current;
    if (!element) return;
    const available = element.clientHeight;
    if (available <= 0) {
      setFit(total);
      return;
    }
    const next = Math.max(1, Math.floor(available / rowHeight));
    setFit(Math.min(total, next));
  }, [rowHeight, total]);

  useIsomorphicLayoutEffect(() => {
    measure();
    const element = ref.current;
    if (!element) return;

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [measure]);

  return {
    ref,
    fit,
    hidden: Math.max(0, total - fit),
  };
}
