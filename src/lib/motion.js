// Shared Apple iOS-inspired motion presets (GPU-only, 60fps restraint)

export const IOS_SPRING = {
  type: 'spring',
  stiffness: 380,
  damping: 32,
};

export const PROGRESS_SPRING = {
  type: 'spring',
  stiffness: 260,
  damping: 30,
};

export const EASE_OUT = [0.22, 1, 0.36, 1];

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.15,
};

export const FADE_UP_INITIAL = {
  opacity: 0,
  y: 16,
};

export const FADE_UP_VISIBLE = {
  opacity: 1,
  y: 0,
};

export const FADE_UP_TRANSITION = {
  duration: 0.4,
  ease: EASE_OUT,
};

export const TAP_SPRING = {
  scale: 0.97,
};
