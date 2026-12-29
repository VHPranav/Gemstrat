import { box } from './HeroBuild';
import css from './build-screens.module.css';

// What sits on the screens in 'What we build': blocks, laid out flat

export type Tone = 'ink' | 'button' | 'soft' | 'image' | 'text' | 'tick';
export type Tile = [x: number, y: number, w: number, h: number, tone: Tone, r?: number];

/** The picture inside an image block, kept in proportion: to the right on a banner, else centred */
export function mountains(x: number, y: number, w: number, h: number) {
  const width = Math.min(w, h * 1.4);
  const left = x + (w - width) * (w > 300 ? 1 : 0.5);
  return `M ${left + width * 0.1} ${y + h * 0.82} l ${width * 0.3} ${-h * 0.42} l ${width * 0.18} ${h * 0.22} l ${width * 0.12} ${-h * 0.14} l ${width * 0.2} ${h * 0.26}`;
}

/** One screen's worth. Its blocks drop in each time it's switched on */
export function Page({ tiles, on }: { tiles: Tile[]; on: boolean }) {
  return (
    <g className={on ? `${css.page} ${css.on}` : css.page}>
      {tiles.map(([x, y, w, h, tone, r], i) => (
        <g key={i} className={css.drop} style={{ animationDelay: `${i * 30}ms` }}>
          {tone !== 'text' && <path className={css.side} d={box(x + 4, y - 4, w, h, r)} />}
          <path className={tone === 'tick' ? css.ink : css[tone]} d={box(x, y, w, h, r)} />
          {tone === 'button' && <path className={css.label} d={`M ${x + w * 0.3} ${y + h / 2} h ${w * 0.4}`} />}
          {tone === 'tick' && <path className={css.check} d={`M ${x + w * 0.24} ${y + h * 0.52} l ${w * 0.18} ${h * 0.18} l ${w * 0.34} ${-h * 0.36}`} />}
          {tone === 'image' && <path className={css.picture} d={mountains(x, y, w, h)} />}
        </g>
      ))}
    </g>
  );
}
