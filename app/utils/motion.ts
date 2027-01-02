// Nonlinear easing curves & spring physics tokens inspired by Emil Kowalski's motion principles.
export const EASE_OUT = [0.23, 1, 0.32, 1] as const
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const

export const SPRING_TAB = {
  type: 'spring' as const,
  duration: 0.42,
  bounce: 0.12
}

export const SPRING_LAYOUT = {
  type: 'spring' as const,
  duration: 0.48,
  bounce: 0.08
}

export const REVEAL_TRANSITION = {
  duration: 0.65,
  ease: EASE_DRAWER
}
