// ---------------------------------------------------------------------------
// focusTimeline
// The pinned "Focus areas" stage: its text (FocusAreas) and its 3D Z (FocusZ)
// read the same clock, `s`, in viewport heights scrolled since it pinned.
// The Z starts whole and centred (where the panel before it left it), moves
// aside and becomes something different for each area, returning to the whole Z
// between them. The last area stays put and is wiped away in pixels.
// ---------------------------------------------------------------------------

const LEAD = 0.4; // before the first area
// Each area's share. 360° Branding (the third) is only a wheel of words, so it
// passes sooner
const AREAS = [1.3, 1.3, 0.8, 1.3, 1.3];
const WIPE = 1; // the pixel wipe into the section below

export const AREA_COUNT = AREAS.length;
/** How long the stage stays pinned, viewport heights */
export const FOCUS_PINNED = LEAD + AREAS.reduce((sum, area) => sum + area, 0) + WIPE;
/** How far the wipe has got, 0 → 1: the last screen of the pinned stretch */
export const focusWipe = (s: number) => clamp01((s - (FOCUS_PINNED - WIPE)) / WIPE);

export const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
export const smooth = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};
/** 0 → 1 over [from, to] */
export const ramp = (t: number, from: number, to: number) => smooth((t - from) / (to - from));

/** Where the clock is: `q` counts areas (2.5 = half way through the third) and
 *  `side` is how far the Z has moved aside for the text */
export function focusAt(s: number) {
  let left = s - LEAD;
  let i = 0;
  while (i < AREA_COUNT - 1 && left >= AREAS[i]) left -= AREAS[i++];
  const q = i + left / AREAS[i];
  return { q, side: ramp(s, 0, 0.55) };
}
