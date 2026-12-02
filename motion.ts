export const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Duration helper: near-instant when the user prefers reduced motion. */
export const dur = (s: number) => (reducedMotion() ? 0.01 : s);
