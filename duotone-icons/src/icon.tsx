/// An icon drawn as an outline round a tinted fill. Both are the one colour the icon is drawn
/// in, one strong and one faint, so it takes any colour and sits on any surface.

import { useId } from "react";
import { type DuotoneIcon, type DuotoneIconProps, IconFrame } from "./frame.tsx";
import { AREA, type Part, Parts } from "./parts.tsx";

/// A sign in a round badge on the lower right corner.
export interface Sign {
  /// A line on the 24 grid, drawn in the badge.
  sign: string;
  width?: number;
}

/// An icon's drawing on the 24 grid.
export interface Drawing {
  name: string;
  /// A shape behind the front one.
  back?: Part[];
  front: Part[];
  /// A hole in the front shape, outlined, so what is behind it shows.
  hole?: Part[];
  /// Details drawn solid on the front shape.
  mark?: Part[];
  /// A line on top of the mark.
  over?: string;
  overWidth?: number;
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

const SHAPE = {
  fill: "currentColor",
  fillOpacity: TINT,
  stroke: "currentColor",
  strokeWidth: OUTLINE,
};
const SOLID = { fill: "currentColor" };
const RING = { fill: "none", stroke: "currentColor", strokeWidth: OUTLINE };
const HIDE = { fill: "#000", stroke: "#000", strokeWidth: OUTLINE };

const by = (id: string, used: boolean) => (used ? `url(#${id})` : undefined);

function Picture({ drawing, ...props }: DuotoneIconProps & { drawing: Drawing }) {
  // React's ids carry punctuation that `url(#…)` can't hold.
  const id = `duotone-${useId().replace(/[^\w-]/g, "")}`;
  const { back = [], front, hole = [], mark = [], over, overWidth = 1.9, badge } = drawing;
  const behind = `${id}-behind`;
  const holes = `${id}-hole`;
  const clear = `${id}-clear`;

  const picture = (
    <>
      <defs>
        {back.length > 0 && (
          // What lies behind the front shape stops at its outline.
          <mask id={behind} maskUnits="userSpaceOnUse" {...AREA}>
            <rect {...AREA} fill="#fff" />
            <Parts parts={front} paint={HIDE} grow={OUTLINE} />
          </mask>
        )}
        {hole.length > 0 && (
          <mask id={holes} maskUnits="userSpaceOnUse" {...AREA}>
            <rect {...AREA} fill="#fff" />
            <Parts parts={hole} paint={{ fill: "#000" }} />
          </mask>
        )}
      </defs>
      {back.length > 0 && (
        <g mask={by(behind, true)}>
          <Parts parts={back} paint={SHAPE} />
        </g>
      )}
      <g mask={by(holes, hole.length > 0)}>
        <Parts parts={front} paint={SHAPE} />
      </g>
      {hole.length > 0 && <Parts parts={hole} paint={RING} />}
      {mark.length > 0 && <Parts parts={mark} paint={SOLID} />}
      {over && (
        <path
          d={over}
          fill="none"
          stroke="currentColor"
          strokeWidth={overWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </>
  );

  const { size, title, ...svg } = props;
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
          </>
        ) : (
          picture
        )}
      </g>
    </IconFrame>
  );
}

export function createDuotoneIcon(drawing: Drawing): DuotoneIcon {
  function Icon(props: DuotoneIconProps) {
    return <Picture {...props} drawing={drawing} />;
  }
  Icon.displayName = `DuotoneIcon(${drawing.name})`;
  return Icon;
}
