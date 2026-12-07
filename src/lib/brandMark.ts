// The "S" of the Gemstrat wordmark (gems.svg, viewBox units, y down): a top
// bar, a bottom bar, two short stubs and the diagonal between them. Stubs are
// trimmed to meet the bars instead of overlapping them, so no faces coincide.
export const S_PIECES: [number, number][][] = [
  // top bar
  [[70.948, 0], [94.147, 0], [94.147, 4], [70.948, 4]],
  // bottom bar
  [[70.948, 19.878], [94.147, 19.878], [94.147, 23.879], [70.948, 23.879]],
  // left stub, hanging from the top bar
  [[70.952, 4], [75.048, 4], [75.048, 10.142], [70.952, 10.142]],
  // diagonal
  [[75.048, 4], [90.05, 13.749], [90.05, 19.878], [75.048, 10.13]],
  // right stub, rising from the bottom bar
  [[90.054, 13.736], [94.151, 13.736], [94.151, 19.878], [90.054, 19.878]],
];
/** Each piece's colour in the wordmark (gems.svg): white, but the diagonal
 *  is grey (#A7A9AC) */
export const S_PIECE_SHADES = ['#ffffff', '#ffffff', '#ffffff', '#a7a9ac', '#ffffff'];
