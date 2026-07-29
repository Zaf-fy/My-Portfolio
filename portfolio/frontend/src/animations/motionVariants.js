import { animationConfig } from './animationConfig';

const { duration, easing, distance, stagger } = animationConfig;

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: duration.normal, ease: easing.standard }
  }
};

export const fadeUp = {
  hidden: { opacity: 0, y: distance.normal },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.normal, ease: easing.entrance }
  }
};

export const fadeDown = {
  hidden: { opacity: 0, y: -distance.normal },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.normal, ease: easing.entrance }
  }
};

export const fadeLeft = {
  hidden: { opacity: 0, x: distance.normal },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.normal, ease: easing.entrance }
  }
};

export const fadeRight = {
  hidden: { opacity: 0, x: -distance.normal },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.normal, ease: easing.entrance }
  }
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.fast, ease: easing.entrance }
  }
};

export const blurIn = {
  hidden: { opacity: 0, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: duration.normal, ease: easing.standard }
  }
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: stagger.normal,
      delayChildren: 0.1
    }
  }
};

export const staggerItem = {
  hidden: { opacity: 0, y: distance.small },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.fast, ease: easing.entrance }
  }
};

export const pageEnter = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.page, ease: easing.entrance }
  },
  exit: {
    opacity: 0,
    y: -16,
    transition: { duration: duration.fast, ease: easing.exit }
  }
};

export const modalEnter = {
  hidden: { opacity: 0, scale: 0.95, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: duration.fast, ease: easing.entrance }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: { duration: duration.instant, ease: easing.exit }
  }
};

export const drawerEnter = {
  hidden: { opacity: 0, x: '100%' },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.normal, ease: easing.entrance }
  },
  exit: {
    opacity: 0,
    x: '100%',
    transition: { duration: duration.fast, ease: easing.exit }
  }
};
