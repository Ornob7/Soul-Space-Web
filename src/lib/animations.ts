
export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 }
};

export const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.43, 0.13, 0.23, 0.96]
    }
  },
  exit: { opacity: 0, y: -20 }
};

export const fadeInDown = {
  initial: { opacity: 0, y: -40 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.43, 0.13, 0.23, 0.96]
    }
  },
  exit: { opacity: 0, y: 20 }
};

export const slideInLeft = {
  initial: { opacity: 0, x: -80 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.43, 0.13, 0.23, 0.96]
    }
  },
  exit: { opacity: 0, x: -80 }
};

export const slideInRight = {
  initial: { opacity: 0, x: 80 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.43, 0.13, 0.23, 0.96]
    }
  },
  exit: { opacity: 0, x: 80 }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.34, 1.56, 0.64, 1]
    }
  },
  exit: { opacity: 0, scale: 0.8 }
};

export const scaleInRotate = {
  initial: { opacity: 0, scale: 0.8, rotate: -5 },
  animate: { 
    opacity: 1, 
    scale: 1, 
    rotate: 0,
    transition: {
      duration: 0.8,
      ease: [0.34, 1.56, 0.64, 1]
    }
  },
  exit: { opacity: 0, scale: 0.8, rotate: 5 }
};

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export const staggerChildrenFast = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05
    }
  }
};

export const staggerChildrenSlow = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.3
    }
  }
};

// Transition presets (for inline use)
export const transitionFast = {
  duration: 0.4,
  ease: [0.25, 0.1, 0.25, 1] as const
};

export const transitionMedium = {
  duration: 0.6,
  ease: [0.43, 0.13, 0.23, 0.96] as const
};

export const transitionSlow = {
  duration: 0.8,
  ease: [0.34, 1.56, 0.64, 1] as const
};

export const transitionBounce = {
  duration: 0.8,
  ease: [0.68, -0.55, 0.265, 1.55] as const
};

// Type-safe variant creation helper
export const createVariants = <T extends string>(
  variants: Record<T, any>
) => variants;

// Usage example:
export const fadeInUpMedium = createVariants({
  initial: { opacity: 0, y: 40 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: transitionMedium
  },
  exit: { opacity: 0, y: -20 }
});

export const slideInLeftBounce = createVariants({
  initial: { opacity: 0, x: -80 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: transitionBounce
  },
  exit: { opacity: 0, x: -80 }
});

export type AnimationVariant = {
  initial?: Record<string, any>;
  animate?: Record<string, any> & { transition?: Record<string, any> };
  exit?: Record<string, any>;
  [key: string]: any;
};

export const fadeInUpWithDelay = (delay: number = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.43, 0.13, 0.23, 0.96],
      delay
    }
  }
});

export const slideInWithDelay = (direction: 'left' | 'right' = 'left', delay: number = 0) => ({
  initial: { 
    opacity: 0, 
    x: direction === 'left' ? -80 : 80 
  },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.43, 0.13, 0.23, 0.96],
      delay
    }
  }
});

// Card animations
export const cardHover = {
  hover: {
    scale: 1.05,
    y: -10,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

export const cardTap = {
  tap: {
    scale: 0.98
  }
};

// Button animations
export const buttonHover = {
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.2
    }
  },
  tap: {
    scale: 0.95
  }
};