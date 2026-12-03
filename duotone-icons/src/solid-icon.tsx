/// An icon drawn as solid shapes, for a drawing that is a silhouette rather than an outline. The
/// front shape is solid; what lies behind it and what is cut out of it (the feet, the eyes and
/// the beak of a penguin) is the faint second tone, so the icon takes any colour and sits on any
/// surface. Layers are cut apart by a thin gap, and details are cut through the shape.

import { useId } from "react";
import { type DuotoneIcon, type DuotoneIconProps, IconFrame } from "./frame.tsx";
import { AREA, type Part, Parts, type Surface, layered } from "./parts.tsx";

/// A solid icon's drawing on the 24 grid.
export interface SolidDrawing {
  name: string;
  /// A shape behind the front one, in the second tone.
  back?: Part[];
  front: Part[];
  /// Cut out of the front shape, so what is behind it shows.
  hole?: Part[];
  /// Details cut through everything, and painted in the second tone.
  mark?: Part[];
  /// Drawn over everything in the brand tone only, in colours of its own: what the logo has in
  /// places that are cut out of the icon.
  inlay?: Part[];
}

/// The gap between the front shape and the one behind it, on each side.
const GAP = 1.3;
/// How much of the colour the second tone takes.
const FAINT = 0.45;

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
  const { back = [], front, hole = [], mark = [], inlay = [] } = drawing;
  const { tone, theme, size, title, ...svg } = props;
  const brand: Surface | undefined = tone === "brand" ? (theme ?? "light") : undefined;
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

/// The drawing with every part named. What is cut out of the front lies on the front.
function movable(drawing: SolidDrawing): SolidDrawing {
  return {
    ...drawing,
    back: drawing.back && layered("back", drawing.back),
    front: layered("front", drawing.front),
    hole: drawing.hole && layered("front", drawing.hole),
    mark: drawing.mark && layered("mark", drawing.mark),
    inlay: drawing.inlay && layered("mark", drawing.inlay),
  };
}

export function createSolidIcon(source: SolidDrawing): DuotoneIcon {
  const drawing = movable(source);
  function Icon(props: DuotoneIconProps) {
    return <Picture {...props} drawing={drawing} />;
  }
  Icon.displayName = `DuotoneIcon(${drawing.name})`;
  return Icon;
}
