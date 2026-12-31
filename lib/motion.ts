export const EASE = {
  expo: [0.16, 1, 0.3, 1] as const,
  quint: [0.22, 1, 0.36, 1] as const,
  sharp: [0.76, 0, 0.24, 1] as const,
};

export const EASE_CSS = {
  expo: "cubic-bezier(0.16, 1, 0.3, 1)",
  quint: "cubic-bezier(0.22, 1, 0.36, 1)",
  sharp: "cubic-bezier(0.76, 0, 0.24, 1)",
};

export const DURATION = {
  fast: 0.35,
  base: 0.6,
  slow: 1.1,
  cinematic: 1.35,
};

export const STAGGER = {
  char: 0.028,
  word: 0.055,
  line: 0.08,
  block: 0.1,
};

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};
