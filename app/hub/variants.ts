export const animationVariants = {
  fromBottom: {
    hidden: { opacity: 0, y: "100vh" },
    visible: {
      opacity: 1,
      y: "0",
      transition: {
        opacity: { duration: 1 },
        y: { duration: 1 },
      },
    },
    exit: { opacity: 0, y: "100%", transition: { duration: 1 } },
  },
  fromSoftBottom: {
    hidden: { opacity: 0, y: "100%" },
    visible: {
      opacity: 1,
      y: "0",
      transition: {
        opacity: { duration: 1 },
        y: { duration: 1 },
      },
    },
    exit: { opacity: 0, y: "100%", transition: { duration: 1 } },
  },
  fromRight: {
    hidden: { opacity: 0, x: "100vh" },
    visible: {
      opacity: 1,
      x: "0vh",
      transition: { duration: 1.0, ease: "easeOut" },
    },
    exit: { opacity: 0, x: "-100vh", transition: { duration: 1 } },
  },
  fromLeft: {
    hidden: { opacity: 0, x: "-100vh" },
    visible: {
      opacity: 1,
      x: "0vh",
      transition: { duration: 1.0, ease: "easeOut" },
    },
    exit: { opacity: 0, x: "100vh", transition: { duration: 1 } },
  },
};

export const optionVariant = {
  hidden: { opacity: 0, y: "50vh", x: "50vh" },
  visible: {
    opacity: 1,
    y: "0",
    x: "0",
    transition: {
      opacity: { duration: 1 },
      y: { duration: 1 },
      x: { duration: 1 },
    },
  },
  exit: { opacity: 0, y: "50vh", x: "-100vh", transition: { duration: 1 } },
};
