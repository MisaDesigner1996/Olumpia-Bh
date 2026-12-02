import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';

export const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface AnimatedTitleProps {
  lines: string[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  italicFirstLine?: boolean;
  immediate?: boolean;
  staggerDelay?: number;
}

/**
 * Masked editorial line-by-line reveal animation for titles.
 * Observes the outer heading container so dynamic line updates and scrolled positions
 * always animate reliably into view.
 */
export const AnimatedTitle: React.FC<AnimatedTitleProps> = ({
  lines,
  className = '',
  as = 'h2',
  italicFirstLine = false,
  immediate = false,
  staggerDelay = 0.08,
}) => {
  const Tag = as;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(headingRef, { once: true });
  const visible = immediate || isInView;

  return (
    <Tag ref={headingRef} className={className}>
      {lines.map((line, idx) => (
        <span key={`${line}-${idx}`} className="block overflow-hidden">
          <motion.span
            className={`block ${idx === 0 && italicFirstLine ? 'italic font-normal' : ''}`}
            initial={{ y: '105%', opacity: 0 }}
            animate={visible ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
            transition={{
              duration: 0.6,
              delay: idx * staggerDelay,
              ease: LUXURY_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * Smooth scroll-triggered reveal wrapper for editorial sections and cards.
 */
export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  className = '',
  delay = 0,
  yOffset = 22,
}) => {
  const blockRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(blockRef, { once: true });

  return (
    <motion.div
      ref={blockRef}
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
      transition={{ duration: 0.55, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
};
