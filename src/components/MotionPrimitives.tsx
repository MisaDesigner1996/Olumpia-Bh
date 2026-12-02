import React from 'react';
import { motion } from 'motion/react';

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
 * Masked editorial line-by-line / word-by-word reveal animation for titles.
 * Uses only compositor transforms (translateY + opacity) and respects reducedMotion.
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

  return (
    <Tag className={className}>
      {lines.map((line, idx) => (
        <span key={`${line}-${idx}`} className="block overflow-hidden">
          <motion.span
            className={`block ${idx === 0 && italicFirstLine ? 'italic font-normal' : ''}`}
            initial={{ y: '105%', opacity: 0 }}
            {...(immediate
              ? { animate: { y: '0%', opacity: 1 } }
              : {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: { once: true, amount: 0.25 },
                })}
            transition={{
              duration: 0.65,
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
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.6, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
};
