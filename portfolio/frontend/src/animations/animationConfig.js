export const animationConfig = {
  duration: {
    instant: 0.15,
    fast: 0.25,
    normal: 0.45,
    slow: 0.75,
    page: 0.6
  },

  easing: {
    standard: [0.22, 1, 0.36, 1],
    entrance: [0.16, 1, 0.3, 1],
    exit: [0.7, 0, 0.84, 0]
  },

  distance: {
    small: 12,
    normal: 24,
    large: 48
  },

  stagger: {
    fast: 0.04,
    normal: 0.08,
    slow: 0.14
  }
};

export default animationConfig;
