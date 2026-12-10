// Shared editorial motion constants and Framer Motion variants
export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const EDITORIAL_VIEWPORT = {
  once: true,
  amount: "some",
} as const;

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.95,
      ease: EDITORIAL_EASE,
      delay,
    },
  }),
};

export const slideUp = {
  hidden: { opacity: 0, y: 14 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.95,
      ease: EDITORIAL_EASE,
      delay,
    },
  }),
};

export const staggerChildren = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.95,
      ease: EDITORIAL_EASE,
      delay,
    },
  }),
};

export const scrollReveal = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.95,
      ease: EDITORIAL_EASE,
      delay,
    },
  }),
};

export const headingMaskVariants = {
  hidden: { y: "100%", opacity: 0 },
  visible: (delay = 0) => ({
    y: "0%",
    opacity: 1,
    transition: {
      duration: 1.0,
      ease: EDITORIAL_EASE,
      delay,
    },
  }),
};

export const imageBreathReveal = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.05,
      ease: EDITORIAL_EASE,
      delay,
    },
  }),
};
