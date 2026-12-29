import { at, Box, Flat, line, OnPlan } from './iso';

// One module of the Digital Solutions drawings: a rounded isometric slab with a
// vent, a port, four screw points and its icon on top. The hero and 'What we
// build' both draw it, each giving its own classes.

export const HALF = 70;
export const HEIGHT = 34;
const DOT = HALF - 14;

// What is on each module, in the order the data lists them, drawn in 20 × 20
const ICONS = [
  // CRM / ERP: a customer record
  { d: 'M -9 -7 H 9 V 7 H -9 Z M -6 -2 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0 M -7 4 C -6 0 -2 0 -1 4 M 2 -2 H 6 M 2 2 H 6', motion: 'pulse' },
  // Automation: a cycle that runs itself
  { d: 'M -7 0 A 7 7 0 0 1 5 -5 M 5 -9 V -5 H 1 M 7 0 A 7 7 0 0 1 -5 5 M -5 9 V 5 H -1', motion: 'spin' },
  // Cloud
  { d: 'M -5 6 C -10 6 -10 -1 -4 -1 C -4 -9 8 -9 7 -1 C 11 -1 11 6 6 6 Z', motion: 'bob' },
  // Data & AI: rising bars
  { d: 'M -9 8 V 2 H -5 V 8 Z M -2 8 V -3 H 2 V 8 Z M 5 8 V -8 H 9 V 8 Z M -11 8 H 11', motion: 'pulse' },
  // Integrations: a link
  { d: 'M -2 2 L 2 -2 M -1 -4 L 1 -6 A 3.5 3.5 0 0 1 6 -1 L 4 1 M 1 4 L -1 6 A 3.5 3.5 0 0 1 -6 1 L -4 -1', motion: 'pulse' },
];

export function Slab({ index, classes }: { index: number; classes: Record<string, string> }) {
  const { d, motion } = ICONS[index % ICONS.length];
  return (
    <>
      <Box hx={HALF} h={HEIGHT} r={18} />
      <Flat z={HEIGHT} hx={HALF - 7} r={13} className={classes.inset} />
      {/* A vent on one face, a port on the other */}
      <path className={classes.detail} d={[-44, -37, -30, -23, -16, -9].map((vx) => line([at(vx, HALF, 9), at(vx, HALF, 25)])).join(' ')} />
      <path className={classes.detail} d={line([at(HALF, -8, 13), at(HALF, -42, 13), at(HALF, -42, 21), at(HALF, -8, 21)], true)} />
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([dx, dy]) => (
        <OnPlan key={`${dx} ${dy}`} x={dx * DOT} y={dy * DOT} z={HEIGHT}>
          <circle className={classes.dot} r="3" />
        </OnPlan>
      ))}
      <OnPlan z={HEIGHT}>
        <g transform="scale(3.1)">
          <g className={classes[motion]}>
            <path className={classes.icon} d={d} pathLength="1" />
          </g>
        </g>
      </OnPlan>
    </>
  );
}
