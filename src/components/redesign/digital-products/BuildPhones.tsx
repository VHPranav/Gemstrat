import { box } from './HeroBuild';
import { APP_SCREENS, flank, PHONE, SHARED } from './phoneScreens';
import { Page } from './screenPage';
import css from './build-screens.module.css';

// App Development's side of 'What we build': one phone whose screen changes.
// For cross-platform a second slides out from behind it, running the same screen

const { w, h, r } = PHONE;
const CROSS_PLATFORM = 2;

/** The body of a phone, standing at the hero's angle */
function Frame({ children }: { children: React.ReactNode }) {
  return (
    <g transform="matrix(.94 .26 0 1 0 0)">
      <path className={css.shadow} d={box(12, 28, w, h, r)} />
      <path className={css.back} d={box(15, -13, w, h, r)} />
      <path className={css.flank} d={flank(w, h, r, 15, -13)} />
      <path className={css.screen} d={box(0, 0, w, h, r)} />
      {children}
      <path className={css.island} d={box(68, 9, 54, 15, 7.5)} />
      <path className={css.edge} d={`M 68 ${h - 9} h 54`} />
    </g>
  );
}

export function BuildPhones({ active, seen }: { active: number; seen: boolean }) {
  const two = active === CROSS_PLATFORM;

  return (
    <>
      <g className={css.twin} style={{ transform: `translate(${two ? 214 : 108}px, ${two ? 14 : 0}px)`, opacity: two ? 1 : 0 }}>
        <Frame>
          <Page tiles={SHARED} on={seen && two} />
        </Frame>
      </g>
      <g className={css.phoneBody} style={{ transform: `translate(${two ? 4 : 108}px, 0)` }}>
        <Frame>
          {APP_SCREENS.map((tiles, index) => (
            <Page key={index} tiles={tiles} on={seen && index === active} />
          ))}
        </Frame>
      </g>
    </>
  );
}
