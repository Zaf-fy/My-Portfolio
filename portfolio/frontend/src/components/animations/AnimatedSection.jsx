import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp } from '../../animations/motionVariants';
import { useAnimation } from '../../context/AnimationContext';

export const AnimatedSection = ({
  children,
  variant = fadeUp,
  delay = 0,
  duration = 0.45,
  once = true,
  amount = 0.2,
  className = '',
  disabled = false
}) => {
  const { isReducedMotion } = useAnimation();

  if (disabled || isReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        ...variant,
        visible: {
          ...variant.visible,
          transition: {
            ...variant.visible?.transition,
            delay,
            duration
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
