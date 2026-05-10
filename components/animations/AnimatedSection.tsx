"use client";

import { ReactNode } from "react";
import { HTMLMotionProps, motion } from "framer-motion";
import { useInViewOnce } from "@/hooks/useInViewOnce";

type AnimatedSectionProps = HTMLMotionProps<"section"> & {
  children: ReactNode;
  delay?: number;
};

export function AnimatedSection({ children, className, delay = 0, ...rest }: AnimatedSectionProps) {
  const { targetRef, isInView } = useInViewOnce<HTMLElement>({ threshold: 0.12 });

  return (
    <motion.section
      ref={targetRef}
      className={className}
      {...rest}
      initial={{ opacity: 0, y: 34 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.section>
  );
}
