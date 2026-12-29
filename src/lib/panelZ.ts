// ---------------------------------------------------------------------------
// panelZ
// What the white "Focus areas" panel's scroll (AboutIntro) and its 3D Z
// (PanelZ) share. As you scroll:
//   open       the Z makes a half turn, so it reads as the logo's mark, while
//              its top L glides to the top left and its bottom L to the bottom
//              right
//   dismantle  the middle diagonal's glass breaks into panels that fly off,
//              leaving a thin outline
//   run        the title crosses the middle, between the two L's
//   close      the glass flies back and the L's close into the Z again
// ---------------------------------------------------------------------------

export interface PanelMotion {
  open: number; // 0-1: turned and pulled apart
  dismantle: number; // 0-1: the middle glass gone
  run: number; // 0-1: the title's travel
  close: number; // 0-1: back into the whole Z
}

/** Scroll timeline, in viewport heights from where the panel pins. The first
 *  screen is the film lifting off it. */
export const PANEL_TIMELINE = {
  open: [1.25, 2] as const,
  dismantle: [1.55, 2.2] as const,
  run: [2.15, 4.15] as const,
  close: [4.2, 4.8] as const,
};
