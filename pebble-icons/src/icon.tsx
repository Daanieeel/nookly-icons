/// An icon drawn as solid shapes. Layers are cut apart by a thin gap, and details are cut
/// through the shape, so the icon takes any colour and sits on any surface.

import { useId } from "react";
import { BADGE, type Drawing, GAP, defineDrawing, movable } from "./drawing.ts";
import { type PebbleIcon, type PebbleIconProps, IconFrame } from "./frame.tsx";
import { plan } from "./plan.ts";
import { AREA, Movable, type Part, Parts } from "./parts.tsx";

export type { Drawing, Sign } from "./drawing.ts";
export { defineDrawing };

const INK = { fill: "currentColor" };
const CUT = { fill: "#000" };

/// Everything a mask cuts out of a white sheet.
function Cut({
  icon,
  id,
  parts,
  around = 0,
}: {
  icon: string;
  id: string;
  parts: readonly Part[];
  around?: number;
}) {
  return (
    <mask id={id} maskUnits="userSpaceOnUse" {...AREA}>
      <rect {...AREA} fill="#fff" />
      <Parts
        icon={icon}
        parts={parts}
        paint={around ? { ...CUT, stroke: "#000", strokeWidth: around } : CUT}
        grow={around}
      />
    </mask>
  );
}

const by = (id: string, used: boolean) => (used ? `url(#${id})` : undefined);

function Picture({ drawing, ...props }: PebbleIconProps & { drawing: Drawing }) {
  // React's ids carry punctuation that `url(#…)` can't hold.
  const id = `pebble-${useId().replace(/[^\w-]/g, "")}`;
  const { over, overWidth = 1.9, overMove, badge } = drawing;
  const { tone, theme, ...rest } = props;
  const { front, hole, mark, inlay, brand, sheets, inFront } = plan(drawing, tone, theme);
  const icon = drawing.name;
  const holes = `${id}-hole`;
  const marks = `${id}-mark`;
  const clear = `${id}-clear`;
  const sign = `${id}-sign`;

  const picture = (
    <>
      <defs>
        {inFront.map((parts, at) => (
          // A drawing never changes, so a sheet's place in it is its identity.
          // oxlint-disable-next-line react/no-array-index-key
          <Cut key={at} icon={icon} id={`${id}-behind-${at}`} parts={parts} around={GAP * 2} />
        ))}
        {hole.length > 0 && <Cut icon={icon} id={holes} parts={hole} />}
        {mark.length > 0 && <Cut icon={icon} id={marks} parts={mark} />}
      </defs>
      <g mask={by(marks, mark.length > 0)}>
        {sheets.map((sheet, at) => (
          // oxlint-disable-next-line react/no-array-index-key
          <g key={at} mask={by(`${id}-behind-${at}`, true)}>
            <Parts icon={icon} parts={sheet} paint={INK} brand={brand} />
          </g>
        ))}
        <g mask={by(holes, hole.length > 0)}>
          <Parts icon={icon} parts={front} paint={INK} brand={brand} />
        </g>
      </g>
      {brand && inlay.length > 0 && <Parts icon={icon} parts={inlay} paint={INK} brand={brand} />}
      {over && (
        <Movable icon={icon} move={overMove}>
          <path
            d={over}
            fill="none"
            stroke="currentColor"
            strokeWidth={overWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Movable>
      )}
    </>
  );

  const { size, title, ...svg } = rest;
  return (
    <IconFrame {...svg} size={size} title={title} name={drawing.name}>
      {badge ? (
        <>
          <mask id={clear} maskUnits="userSpaceOnUse" {...AREA}>
            <rect {...AREA} fill="#fff" />
            <circle cx={BADGE.cx} cy={BADGE.cy} r={BADGE.clear} fill="#000" />
          </mask>
          <mask id={sign} maskUnits="userSpaceOnUse" {...AREA}>
            <rect {...AREA} fill="#fff" />
            <path
              d={badge.sign}
              fill="#000"
              stroke="#000"
              strokeWidth={badge.width ?? 2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </mask>
          <g mask={by(clear, true)}>{picture}</g>
          <Movable icon={icon} move="badge">
            <g mask={by(sign, true)}>
              <circle cx={BADGE.cx} cy={BADGE.cy} r={BADGE.r} fill="currentColor" />
            </g>
          </Movable>
        </>
      ) : (
        picture
      )}
    </IconFrame>
  );
}

export function createPebbleIcon(source: Drawing): PebbleIcon {
  const drawing = movable(source);
  function Icon(props: PebbleIconProps) {
    return <Picture {...props} drawing={drawing} />;
  }
  Icon.displayName = `PebbleIcon(${drawing.name})`;
  return Icon;
}
