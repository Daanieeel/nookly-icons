/// An icon drawn as solid shapes. Layers are cut apart by a thin gap, and details are cut
/// through the shape, so the icon takes any colour and sits on any surface.

import { useId } from "react";
import { type PebbleIcon, type PebbleIconProps, IconFrame } from "./frame.tsx";
import { AREA, Movable, type Part, Parts, type Surface, layered } from "./parts.tsx";

/// A sign in a round badge on the lower right corner.
export interface Sign {
  /// A line on the 24 grid, cut out of the badge.
  sign: string;
  width?: number;
}

/// An icon's drawing on the 24 grid.
export interface Drawing {
  name: string;
  /// A solid shape behind the front one. Parts that are `sheer` are sheets of a stack, each
  /// with a gap to the ones in front of it.
  back?: Part[];
  front: Part[];
  /// Cut out of the front shape, so what is behind it shows.
  hole?: Part[];
  /// Details cut through everything.
  mark?: Part[];
  /// Drawn over everything in the brand tone only, in colours of its own: what the logo has in
  /// places that are cut out of the icon.
  inlay?: Part[];
  /// A line on top of the mark.
  over?: string;
  overWidth?: number;
  /// Names the line on top, if it can move on its own.
  overMove?: string;
  badge?: Sign;
}

/// The gap between the front shape and the one behind it, on each side.
const GAP = 1.3;
/// The badge keeps clear of a wider circle, which leaves a gap around it.
const BADGE = { cx: 17.6, cy: 17.6, r: 6.2, clear: 8.4 };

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
  const {
    back = [],
    front,
    hole = [],
    mark = [],
    inlay = [],
    over,
    overWidth = 1.9,
    overMove,
    badge,
  } = drawing;
  const { tone, theme, ...rest } = props;
  const brand: Surface | undefined = tone === "brand" ? (theme ?? "light") : undefined;
  const icon = drawing.name;
  const holes = `${id}-hole`;
  const marks = `${id}-mark`;
  const clear = `${id}-clear`;
  const sign = `${id}-sign`;
  // A back shape is one shape, however many parts it has, unless the parts are sheets of a stack.
  const stack = back.some((part) => part.opacity !== undefined);
  const sheets = stack ? back.map((part) => [part]) : back.length > 0 ? [back] : [];
  // What lies in front of each sheet, which it is cut away from.
  const inFront = sheets.map((_, at) => [...sheets.slice(at + 1).flat(), ...front]);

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

/// The drawing with every part named. What is cut out of the front lies on the front.
function movable(drawing: Drawing): Drawing {
  return {
    ...drawing,
    back: drawing.back && layered("back", drawing.back),
    front: layered("front", drawing.front),
    hole: drawing.hole && layered("front", drawing.hole),
    mark: drawing.mark && layered("mark", drawing.mark),
    inlay: drawing.inlay && layered("mark", drawing.inlay),
    overMove: drawing.over && (drawing.overMove ?? "over"),
  };
}

export function createPebbleIcon(source: Drawing): PebbleIcon {
  const drawing = movable(source);
  function Icon(props: PebbleIconProps) {
    return <Picture {...props} drawing={drawing} />;
  }
  Icon.displayName = `PebbleIcon(${drawing.name})`;
  return Icon;
}
