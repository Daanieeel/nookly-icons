/// An icon drawn as solid shapes, for a drawing that is a silhouette rather than an outline. The
/// front shape is solid; what lies behind it and what is cut out of it (the feet, the eyes and
/// the beak of a penguin) is the faint second tone, so the icon takes any colour and sits on any
/// surface. Layers are cut apart by a thin gap, and details are cut through the shape.

import { useId } from "react";
import { FAINT, GAP, type SolidDrawing, defineSolid, movableSolid } from "./drawing.ts";
import { type DuotoneIcon, type DuotoneIconProps, IconFrame } from "./frame.tsx";
import { planSolid } from "./plan.ts";
import { AREA, type Part, Parts } from "./parts.tsx";

export type { SolidDrawing } from "./drawing.ts";
export { defineSolid };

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

function Picture({ drawing, ...props }: DuotoneIconProps & { drawing: SolidDrawing }) {
  // React's ids carry punctuation that `url(#…)` can't hold.
  const id = `duotone-${useId().replace(/[^\w-]/g, "")}`;
  const { tone, theme, size, title, ...svg } = props;
  const { back, front, hole, mark, inlay, brand } = planSolid(drawing, tone, theme);
  const icon = drawing.name;
  const behind = `${id}-behind`;
  const holes = `${id}-hole`;
  const marks = `${id}-mark`;
  // The brand tone has colours of its own, so nothing in it is faint.
  const faint = brand ? undefined : FAINT;

  return (
    <IconFrame {...svg} size={size} title={title} name={icon}>
      <defs>
        {back.length > 0 && <Cut icon={icon} id={behind} parts={front} around={GAP * 2} />}
        {hole.length > 0 && <Cut icon={icon} id={holes} parts={hole} />}
        {mark.length > 0 && <Cut icon={icon} id={marks} parts={mark} />}
      </defs>
      <g mask={by(marks, mark.length > 0)}>
        {back.length > 0 && (
          <g mask={by(behind, true)} opacity={faint}>
            <Parts icon={icon} parts={back} paint={INK} brand={brand} />
          </g>
        )}
        <g mask={by(holes, hole.length > 0)}>
          <Parts icon={icon} parts={front} paint={INK} brand={brand} />
        </g>
      </g>
      {brand ? (
        inlay.length > 0 && <Parts icon={icon} parts={inlay} paint={INK} brand={brand} />
      ) : (
        <g opacity={FAINT}>
          <Parts icon={icon} parts={mark} paint={INK} />
        </g>
      )}
    </IconFrame>
  );
}

export function createSolidIcon(source: SolidDrawing): DuotoneIcon {
  const drawing = movableSolid(source);
  function Icon(props: DuotoneIconProps) {
    return <Picture {...props} drawing={drawing} />;
  }
  Icon.displayName = `DuotoneIcon(${drawing.name})`;
  return Icon;
}
