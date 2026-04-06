"use client";

import { useInView } from "react-intersection-observer";

type UseInViewOnceOptions = {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number;
};

export function useInViewOnce<T extends HTMLElement = HTMLDivElement>(options?: UseInViewOnceOptions) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    root: options?.root ?? null,
    rootMargin: options?.rootMargin ?? "0px 0px -12% 0px",
    threshold: options?.threshold ?? 0.2,
  });

  return { targetRef: ref as (node?: T | null) => void, isInView: inView };
}
