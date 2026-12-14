import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const VIEWPORT_ONCE = { once: true, amount: 0.08 } as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Standard global Fade Up reveal (opacity 0 -> 1, translateY 18px -> 0, 450ms ease-out).
 * Runs once on viewport entry (or immediately on mount when `immediate` is true for above-the-fold hero elements).
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const transition = {
    duration: 0.45,
    delay: Math.min(delay, 0.45),
    ease: EASE_OUT,
  };

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerStep?: number;
  immediate?: boolean;
}

/**
 * Viewport or mount stagger wrapper for card grids, stats, and tool collections.
 */
export function StaggerContainer({
  children,
  className = '',
  staggerStep = 0.09,
  immediate = false,
}: StaggerContainerProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerStep,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        variants={variants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, ease: EASE_OUT },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface PageWrapperProps {
  children: ReactNode;
  className?: string;
}

/**
 * Simple 250ms opacity fade on route entry (does not block browser Back/Forward or scroll restoration).
 */
export function PageWrapper({ children, className = '' }: PageWrapperProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
