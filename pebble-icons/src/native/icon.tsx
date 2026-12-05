/// An icon drawn as solid shapes, with `react-native-svg`. It follows `../icon.tsx` part for
/// part, from the same drawings: layers are cut apart by a thin gap, and details are cut
/// through the shape, so the icon takes any colour and sits on any surface.

import { useId } from "react";
import { Circle, Defs, G, Mask, Path, Rect } from "react-native-svg";
import { BADGE, type Drawing, GAP, defineDrawing, movable } from "../drawing.ts";
import { plan } from "../plan.ts";
import { type PebbleIcon, type PebbleIconProps, IconFrame } from "./frame.tsx";
import { AREA, Movable, type Part, Parts } from "./parts.tsx";

export type { Drawing, Sign } from "../drawing.ts";
export { defineDrawing };

const INK = { fill: "currentColor" };
const CUT = { fill: "#000" };

/// Everything a mask cuts out of a white sheet.
function Cut({ id, parts, around = 0 }: { id: string; parts: readonly Part[]; around?: number }) {
  return (
    <Mask id={id} maskUnits="userSpaceOnUse" {...AREA}>
      <Rect {...AREA} fill="#fff" />
      <Parts
        parts={parts}
        paint={around ? { ...CUT, stroke: "#000", strokeWidth: around } : CUT}
        grow={around}
      />
    </Mask>
  );
}

const by = (id: string, used: boolean) => (used ? `url(#${id})` : undefined);

function Picture({ drawing, ...props }: PebbleIconProps & { drawing: Drawing }) {
  // React's ids carry punctuation that `url(#…)` can't hold.
  const id = `pebble-${useId().replace(/[^\w-]/g, "")}`;
  const { over, overWidth = 1.9, overMove, badge } = drawing;
  const { tone, theme, ...rest } = props;
  const { front, hole, mark, inlay, brand, sheets, inFront } = plan(drawing, tone, theme);
  const holes = `${id}-hole`;
  const marks = `${id}-mark`;
  const clear = `${id}-clear`;
  const sign = `${id}-sign`;

  const picture = (
    <>
      <Defs>
        {inFront.map((parts, at) => (
          // A drawing never changes, so a sheet's place in it is its identity.
          // oxlint-disable-next-line react/no-array-index-key
          <Cut key={at} id={`${id}-behind-${at}`} parts={parts} around={GAP * 2} />
        ))}
        {hole.length > 0 && <Cut id={holes} parts={hole} />}
        {mark.length > 0 && <Cut id={marks} parts={mark} />}
      </Defs>
      <G mask={by(marks, mark.length > 0)}>
        {sheets.map((sheet, at) => (
          // oxlint-disable-next-line react/no-array-index-key
          <G key={at} mask={by(`${id}-behind-${at}`, true)}>
            <Parts parts={sheet} paint={INK} brand={brand} />
          </G>
        ))}
        <G mask={by(holes, hole.length > 0)}>
          <Parts parts={front} paint={INK} brand={brand} />
        </G>
      </G>
      {brand && inlay.length > 0 && <Parts parts={inlay} paint={INK} brand={brand} />}
      {over && (
        <Movable move={overMove}>
          <Path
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
          <Defs>
            <Mask id={clear} maskUnits="userSpaceOnUse" {...AREA}>
              <Rect {...AREA} fill="#fff" />
              <Circle cx={BADGE.cx} cy={BADGE.cy} r={BADGE.clear} fill="#000" />
            </Mask>
            <Mask id={sign} maskUnits="userSpaceOnUse" {...AREA}>
              <Rect {...AREA} fill="#fff" />
              <Path
                d={badge.sign}
                fill="#000"
                stroke="#000"
                strokeWidth={badge.width ?? 2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Mask>
          </Defs>
          <G mask={by(clear, true)}>{picture}</G>
          <Movable move="badge">
            <G mask={by(sign, true)}>
              <Circle cx={BADGE.cx} cy={BADGE.cy} r={BADGE.r} fill="currentColor" />
            </G>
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
