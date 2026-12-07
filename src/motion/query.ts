/**
 * The conditions under which motion is allowed, in one place.
 *
 * Both are evaluated by a tiny inline script in <head> before first paint and
 * written to <html> as data-motion / data-pin, so the server HTML, the CSS and
 * the scroll engine all agree without a layout jump on hydration.
 */

/** Things may fade in as they arrive. */
export const MOTION_QUERY = '(prefers-reduced-motion: no-preference)';

/**
 * A section may stop and hold. Only when motion is welcome, the pointer is a
 * mouse or trackpad (small on-glass targets), AND the window is
 * big enough that a held stage can show all of itself. Otherwise every hold
 * is an ordinary section.
 */
export const PIN_QUERY =
  '(prefers-reduced-motion: no-preference) and (min-width: 880px) and (min-height: 680px) and (pointer: fine)';

export const HEAD_SCRIPT = `(function(){try{var d=document.documentElement,m=window.matchMedia;d.dataset.motion=m(${JSON.stringify(
  MOTION_QUERY,
)}).matches?'on':'off';d.dataset.pin=m(${JSON.stringify(PIN_QUERY)}).matches?'on':'off';}catch(e){}})();`;
