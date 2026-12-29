import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'a';
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  delay = 0,
  as = 'div',
  href,
  target,
  rel,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement | HTMLAnchorElement | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const innerContent = (
    <>
      {/* Cursor-following radial border spotlight (1px crisp border mask) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, rgba(255,255,255,0.34), transparent 65%)`,
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          padding: '1px',
        }}
      />
      {/* Subtle monochrome surface sheen following cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(340px circle at ${pos.x}px ${pos.y}px, rgba(255,255,255,0.038), transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </>
  );

  const sharedClasses = `group relative overflow-hidden rounded-2xl bg-[#0d0d0d] border border-white/[0.08] transition-colors duration-300 ${className}`;

  if (as === 'a' && href) {
    return (
      <motion.a
        ref={(node) => {
          cardRef.current = node;
        }}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
        className={sharedClasses}
      >
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.div
      ref={(node) => {
        cardRef.current = node;
      }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      className={sharedClasses}
    >
      {innerContent}
    </motion.div>
  );
};
