/// An icon drawn as an outline round a tinted fill, with `react-native-svg`. It follows
/// `../icon.tsx` part for part, from the same drawings. Both are the one colour the icon is
/// drawn in, one strong and one faint, so it takes any colour and sits on any surface.

import { useId } from "react";
import { Circle, Defs, G, Mask, Path, Rect } from "react-native-svg";
import {
  BADGE,
  type Drawing,
  OUTLINE,
  SOFTNESS,
  TINT,
  defineDrawing,
  movable,
} from "../drawing.ts";
import { layerOf, plan } from "../plan.ts";
import { DanceContext, type Dance, useDancer } from "./dance.ts";
import { type DuotoneIcon, type DuotoneIconProps, IconFrame } from "./frame.tsx";
import { FRAMES } from "./motion/frames.ts";
import { prefersLessMotion } from "./reduced-motion.ts";
import { AREA, Movable, type Part, Parts, type Surface } from "./parts.tsx";

export type { Drawing, Sign } from "../drawing.ts";
export { defineDrawing };

const OUTLINED = { fill: "none", stroke: "currentColor", strokeWidth: OUTLINE };
const SOLID = { fill: "currentColor" };
const HIDE = { fill: "#000", stroke: "#000", strokeWidth: OUTLINE };

const by = (id: string, used: boolean) => (used ? `url(#${id})` : undefined);

/// One layer: see `layerOf` for how its parts are tinted and outlined.
function Layer({ id, parts, brand }: { id: string; parts: readonly Part[]; brand?: Surface }) {
  const { shapes, lines, joined } = layerOf(parts);
  return (
    <>
      {joined && (
        <Defs>
          {shapes.map((_, at) => (
            // A drawing never changes, so a part's place in it is its identity.
            // oxlint-disable-next-line react/no-array-index-key
            <Mask key={at} id={`${id}-${at}`} maskUnits="userSpaceOnUse" {...AREA}>
              <Rect {...AREA} fill="#fff" />
              <Parts
                parts={[...shapes.filter((_, other) => other !== at), ...lines]}
                paint={{ fill: "#000" }}
              />
            </Mask>
          ))}
        </Defs>
      )}
      <G opacity={TINT}>
        <Parts parts={shapes} paint={{ fill: "currentColor" }} brand={brand} />
      </G>
      {shapes.map((part, at) => (
        // oxlint-disable-next-line react/no-array-index-key
        <G key={at} mask={by(`${id}-${at}`, joined)}>
          <Parts parts={[part]} paint={OUTLINED} brand={brand} />
        </G>
      ))}
      <Parts parts={lines} paint={OUTLINED} brand={brand} />
    </>
  );
}

function Picture({
  drawing,
  dance,
  ...props
}: DuotoneIconProps & { drawing: Drawing; dance?: Dance }) {
  // React's ids carry punctuation that `url(#…)` can't hold.
  const id = `duotone-${useId().replace(/[^\w-]/g, "")}`;
  const { over, overWidth = 1.9, overMove, badge } = drawing;
  const { tone, theme, pressed, ...rest } = props;
  const dancer = useDancer(dance, pressed, FRAMES, prefersLessMotion);
  const { front, hole, mark, outlined, brand, sheets, inFront } = plan(drawing, tone, theme);
  const holes = `${id}-hole`;
  const clear = `${id}-clear`;

  const picture = (
    <>
      <Defs>
        {inFront.map((parts, at) => (
          // A drawing never changes, so a sheet's place in it is its identity.
          // oxlint-disable-next-line react/no-array-index-key
          <Mask key={at} id={`${id}-behind-${at}`} maskUnits="userSpaceOnUse" {...AREA}>
            <Rect {...AREA} fill="#fff" />
            <Parts parts={parts} paint={HIDE} grow={OUTLINE} />
          </Mask>
        ))}
        {hole.length > 0 && (
          <Mask id={holes} maskUnits="userSpaceOnUse" {...AREA}>
            <Rect {...AREA} fill="#fff" />
            <Parts parts={hole} paint={{ fill: "#000" }} />
          </Mask>
        )}
      </Defs>
      {sheets.map((sheet, at) => (
        // oxlint-disable-next-line react/no-array-index-key
        <G key={at} mask={by(`${id}-behind-${at}`, true)}>
          <Layer id={`${id}-sheet-${at}`} parts={sheet} brand={brand} />
        </G>
      ))}
      <G mask={by(holes, hole.length > 0)}>
        <Layer id={`${id}-front`} parts={front} brand={brand} />
      </G>
      {outlined.length > 0 && <Parts parts={outlined} paint={OUTLINED} />}
      {mark.length > 0 && <Parts parts={mark} paint={SOLID} />}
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
      <DanceContext.Provider value={dancer}>
        <G opacity={SOFTNESS}>
          {badge ? (
            <>
              <Defs>
                <Mask id={clear} maskUnits="userSpaceOnUse" {...AREA}>
                  <Rect {...AREA} fill="#fff" />
                  <Circle cx={BADGE.cx} cy={BADGE.cy} r={BADGE.clear} fill="#000" />
                </Mask>
              </Defs>
              <G mask={by(clear, true)}>{picture}</G>
              <Movable move="badge">
                <Circle
                  cx={BADGE.cx}
                  cy={BADGE.cy}
                  r={BADGE.r}
                  fill="currentColor"
                  fillOpacity={TINT}
                  stroke="currentColor"
                  strokeWidth={OUTLINE}
                />
                <Path
                  d={badge.sign}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={Math.min(badge.width ?? 2.5, 2)}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Movable>
            </>
          ) : (
            picture
          )}
        </G>
      </DanceContext.Provider>
    </IconFrame>
  );
}

/// A component for a drawing. `dance` is what its parts do when it is pressed.
export function createDuotoneIcon(source: Drawing, dance?: Dance): DuotoneIcon {
  const drawing = movable(source);
  function Icon(props: DuotoneIconProps) {
    return <Picture {...props} drawing={drawing} dance={dance} />;
  }
  Icon.displayName = `DuotoneIcon(${drawing.name})`;
  return Icon;
}
