/// An icon drawn as solid shapes, with `react-native-svg`, for a drawing that is a silhouette
/// rather than an outline. It follows `../solid-icon.tsx` part for part, from the same drawings.
/// The front shape is solid; what lies behind it and what is cut out of it (the feet, the eyes
/// and the beak of a penguin) is the faint second tone.

import { useId } from "react";
import { Defs, G, Mask, Rect } from "react-native-svg";
import { FAINT, GAP, type SolidDrawing, defineSolid, movableSolid } from "../drawing.ts";
import { planSolid } from "../plan.ts";
import { DanceContext, type Dance, useDancer } from "./dance.ts";
import { type DuotoneIcon, type DuotoneIconProps, IconFrame } from "./frame.tsx";
import { FRAMES } from "./motion/frames.ts";
import { prefersLessMotion } from "./reduced-motion.ts";
import { AREA, type Part, Parts } from "./parts.tsx";

export type { SolidDrawing } from "../drawing.ts";
export { defineSolid };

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

function Picture({
  drawing,
  dance,
  ...props
}: DuotoneIconProps & { drawing: SolidDrawing; dance?: Dance }) {
  // React's ids carry punctuation that `url(#…)` can't hold.
  const id = `duotone-${useId().replace(/[^\w-]/g, "")}`;
  const { tone, theme, pressed, size, title, ...svg } = props;
  const dancer = useDancer(dance, pressed, FRAMES, prefersLessMotion);
  const { back, front, hole, mark, inlay, brand } = planSolid(drawing, tone, theme);
  const behind = `${id}-behind`;
  const holes = `${id}-hole`;
  const marks = `${id}-mark`;
  // The brand tone has colours of its own, so nothing in it is faint.
  const faint = brand ? undefined : FAINT;

  return (
    <IconFrame {...svg} size={size} title={title} name={drawing.name}>
      <DanceContext.Provider value={dancer}>
        <Defs>
          {back.length > 0 && <Cut id={behind} parts={front} around={GAP * 2} />}
          {hole.length > 0 && <Cut id={holes} parts={hole} />}
          {mark.length > 0 && <Cut id={marks} parts={mark} />}
        </Defs>
        <G mask={by(marks, mark.length > 0)}>
          {back.length > 0 && (
            <G mask={by(behind, true)} opacity={faint}>
              <Parts parts={back} paint={INK} brand={brand} />
            </G>
          )}
          <G mask={by(holes, hole.length > 0)}>
            <Parts parts={front} paint={INK} brand={brand} />
          </G>
        </G>
        {brand ? (
          inlay.length > 0 && <Parts parts={inlay} paint={INK} brand={brand} />
        ) : (
          <G opacity={FAINT}>
            <Parts parts={mark} paint={INK} />
          </G>
        )}
      </DanceContext.Provider>
    </IconFrame>
  );
}

/// A component for a drawing. `dance` is what its parts do when it is pressed.
export function createSolidIcon(source: SolidDrawing, dance?: Dance): DuotoneIcon {
  const drawing = movableSolid(source);
  function Icon(props: DuotoneIconProps) {
    return <Picture {...props} drawing={drawing} dance={dance} />;
  }
  Icon.displayName = `DuotoneIcon(${drawing.name})`;
  return Icon;
}
