/// An icon drawn as an outline round a tinted fill. Both are the one colour the icon is drawn
/// in, one strong and one faint, so it takes any colour and sits on any surface.

import { useId } from "react";
import { type DuotoneIcon, type DuotoneIconProps, IconFrame } from "./frame.tsx";
import { AREA, Movable, type Part, Parts, type Surface, layered } from "./parts.tsx";

/// A sign in a round badge on the lower right corner.
export interface Sign {
  /// A line on the 24 grid, drawn in the badge.
  sign: string;
  width?: number;
}

/// An icon's drawing on the 24 grid.
export interface Drawing {
  name: string;
  /// A shape behind the front one. Parts that are `sheer` are sheets of a stack, each stopping
  /// at the outline of the ones in front of it.
  back?: Part[];
  front: Part[];
  /// A hole in the front shape, outlined, so what is behind it shows.
  hole?: Part[];
  /// Details drawn solid on the front shape.
  mark?: Part[];
  /// A line on top of the mark.
  over?: string;
  overWidth?: number;
  /// Names the line on top, if it can move on its own.
  overMove?: string;
  badge?: Sign;
}

/// The width of the outline.
const OUTLINE = 2.25;
/// How much of the colour the fill takes.
const TINT = 0.14;
/// The whole icon is a little softer than the colour it is drawn in, so the outline does not
/// shout. One opacity for the group, so nothing is darker where two strokes cross.
const SOFTNESS = 0.82;
/// The badge keeps clear of a wider circle, which leaves a gap around it.
const BADGE = { cx: 17.6, cy: 17.6, r: 5.6, clear: 8.4 };

const OUTLINED = { fill: "none", stroke: "currentColor", strokeWidth: OUTLINE };
const SOLID = { fill: "currentColor" };
const HIDE = { fill: "#000", stroke: "#000", strokeWidth: OUTLINE };

const by = (id: string, used: boolean) => (used ? `url(#${id})` : undefined);

/// A layer is one shape, however many parts it has: the parts are tinted together, so where two
/// overlap the tint is no stronger, and an outline stops where it runs into another part, so
/// only the outline of the whole shape is drawn. A line is only ever a stroke, and a shape's
/// outline stops where a line runs into it, so a shaft flows into its arrowhead.
function Layer({
  icon,
  id,
  parts,
  brand,
}: {
  icon: string;
  id: string;
  parts: readonly Part[];
  brand?: Surface;
}) {
  const shapes = parts.filter((part) => part.kind !== "line");
  const lines = parts.filter((part) => part.kind === "line");
  const joined = shapes.length + lines.length > 1;
  return (
    <>
      {joined && (
        <defs>
          {shapes.map((_, at) => (
            // A drawing never changes, so a part's place in it is its identity.
            // oxlint-disable-next-line react/no-array-index-key
            <mask key={at} id={`${id}-${at}`} maskUnits="userSpaceOnUse" {...AREA}>
              <rect {...AREA} fill="#fff" />
              <Parts
                icon={icon}
                parts={[...shapes.filter((_, other) => other !== at), ...lines]}
                paint={{ fill: "#000" }}
              />
            </mask>
          ))}
        </defs>
      )}
      <g opacity={TINT}>
        <Parts icon={icon} parts={shapes} paint={{ fill: "currentColor" }} brand={brand} />
      </g>
      {shapes.map((part, at) => (
        // oxlint-disable-next-line react/no-array-index-key
        <g key={at} mask={by(`${id}-${at}`, joined)}>
          <Parts icon={icon} parts={[part]} paint={OUTLINED} brand={brand} />
        </g>
      ))}
      <Parts icon={icon} parts={lines} paint={OUTLINED} brand={brand} />
    </>
  );
}

function Picture({ drawing, ...props }: DuotoneIconProps & { drawing: Drawing }) {
  // React's ids carry punctuation that `url(#…)` can't hold.
  const id = `duotone-${useId().replace(/[^\w-]/g, "")}`;
  const {
    back = [],
    front,
    hole = [],
    mark = [],
    over,
    overWidth = 1.9,
    overMove,
    badge,
  } = drawing;
  const { tone, theme, ...rest } = props;
  const brand: Surface | undefined = tone === "brand" ? (theme ?? "light") : undefined;
  const icon = drawing.name;
  const holes = `${id}-hole`;
  const clear = `${id}-clear`;
  // A hole is outlined, but a line cut through the shape, such as the gap round a strike, only
  // parts what lies on either side of it.
  const outlined = hole.filter((part) => part.kind !== "line");
  // A back shape is one shape, however many parts it has, unless the parts are sheets of a stack.
  const stack = back.some((part) => part.opacity !== undefined);
  const sheets = stack ? back.map((part) => [part]) : back.length > 0 ? [back] : [];
  // What lies in front of each sheet, where it stops.
  const inFront = sheets.map((_, at) => [...sheets.slice(at + 1).flat(), ...front]);

  const picture = (
    <>
      <defs>
        {inFront.map((parts, at) => (
          // A drawing never changes, so a sheet's place in it is its identity.
          // oxlint-disable-next-line react/no-array-index-key
          <mask key={at} id={`${id}-behind-${at}`} maskUnits="userSpaceOnUse" {...AREA}>
            <rect {...AREA} fill="#fff" />
            <Parts icon={icon} parts={parts} paint={HIDE} grow={OUTLINE} />
          </mask>
        ))}
        {hole.length > 0 && (
          <mask id={holes} maskUnits="userSpaceOnUse" {...AREA}>
            <rect {...AREA} fill="#fff" />
            <Parts icon={icon} parts={hole} paint={{ fill: "#000" }} />
          </mask>
        )}
      </defs>
      {sheets.map((sheet, at) => (
        // oxlint-disable-next-line react/no-array-index-key
        <g key={at} mask={by(`${id}-behind-${at}`, true)}>
          <Layer icon={icon} id={`${id}-sheet-${at}`} parts={sheet} brand={brand} />
        </g>
      ))}
      <g mask={by(holes, hole.length > 0)}>
        <Layer icon={icon} id={`${id}-front`} parts={front} brand={brand} />
      </g>
      {outlined.length > 0 && <Parts icon={icon} parts={outlined} paint={OUTLINED} />}
      {mark.length > 0 && <Parts icon={icon} parts={mark} paint={SOLID} />}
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
      <g opacity={SOFTNESS}>
        {badge ? (
          <>
            <mask id={clear} maskUnits="userSpaceOnUse" {...AREA}>
              <rect {...AREA} fill="#fff" />
              <circle cx={BADGE.cx} cy={BADGE.cy} r={BADGE.clear} fill="#000" />
            </mask>
            <g mask={by(clear, true)}>{picture}</g>
            <Movable icon={icon} move="badge">
              <circle
                cx={BADGE.cx}
                cy={BADGE.cy}
                r={BADGE.r}
                fill="currentColor"
                fillOpacity={TINT}
                stroke="currentColor"
                strokeWidth={OUTLINE}
              />
              <path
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
      </g>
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
    overMove: drawing.over && (drawing.overMove ?? "over"),
  };
}

export function createDuotoneIcon(source: Drawing): DuotoneIcon {
  const drawing = movable(source);
  function Icon(props: DuotoneIconProps) {
    return <Picture {...props} drawing={drawing} />;
  }
  Icon.displayName = `DuotoneIcon(${drawing.name})`;
  return Icon;
}
