/** False when the visitor's system asks for less motion. */
export const motionAllowed = () =>
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
