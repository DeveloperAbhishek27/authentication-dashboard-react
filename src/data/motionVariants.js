export const fadeDown = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
};
export const fadeDownProfile = {
  hidden: {
    opacity: 0,
    y: -10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.2,
    },
  },
};

// Button / CTA animation
export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
};

export const cardFadeUp = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      delay: index * 0.1,
    },
  }),
};
export const sidebarFadeIn = {
  hidden: {
    opacity: 0,
    x: -300, // start left
  },
  visible: (index = 0) => ({
    opacity: 1,
    x: 0, // end at normal position
    transition: {
      duration: 0.5,
      delay: index * 0.1, // aap chaho to delay adjust kar sakte ho
    },
  }),
};

// Testimonial fade
export const fadeIn = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.8,
    },
  },
};

// Floating star animation (background dots)
export const floatingStar = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: [0, 0.5, 0],
    y: [0, -20],
    transition: {
      duration: 3,
      repeat: Infinity,
    },
  },
};
