/// The glass icon drawn with `react-native-svg`. It follows `../glass-icon.tsx` part for part,
/// from the same drawings, with one difference: `react-native-svg` has no `feMorphology`, so
/// the glass edge is made without it (see `RimFilter`).

import { useContext, useId } from "react";
import {
  Defs,
  FeColorMatrix,
  FeComposite,
  FeFlood,
  FeGaussianBlur,
  FeMerge,
  FeMergeNode,
  FeOffset,
  Filter,
  G,
  LinearGradient,
  Mask,
  Path,
  Rect,
  Stop,
} from "react-native-svg";
import { type Drawing, defineDrawing, movable } from "../drawing.ts";
import type { Look } from "../palette.ts";
import { plan } from "../plan.ts";
import { Badged } from "./badge.tsx";
import { DanceContext, type Dance, useDancer } from "./dance.ts";
import { FRAMES } from "./motion/frames.ts";
import { prefersLessMotion } from "./reduced-motion.ts";
import {
  type GlassIcon,
  type GlassIconProps,
  GlassContext,
  IconFrame,
  ownProps,
} from "./frame.tsx";
import { AREA, Movable, type Part, Parts, together } from "./parts.tsx";

export type { BrandLayer, Colour, Drawing } from "../drawing.ts";
export { defineDrawing };

/// How many points one unit of the 24 grid is. `react-native-svg` blurs by a number of points
/// that does not follow the `viewBox`, so a blur that is right at 24 points would be half as
/// wide at 48 and the glass would look sharper. Every blur is multiplied by this to make up for
/// it. A size that is not a number of points (`100%`) can't be known, and counts as 24.
const pointsPerUnit = (size: number | string) => {
  const points = typeof size === "number" ? size : Number.parseFloat(String(size));
  return /^\s*[\d.]+(px)?\s*$/.test(String(size)) && points > 0 ? points / 24 : 1;
};

const FILTER = { ...AREA, filterUnits: "userSpaceOnUse" } as const;

/// How the edge of the glass is found without `feMorphology`.
///
/// The edge is the strip just inside the outline: the shape, less the shape eroded by a
/// fraction of a unit. Eroding is what `react-native-svg` can't do. So the shape's alpha is
/// blurred and cut at the level a blur reaches that far inside a straight edge, which leaves the
/// shape eroded by the same distance, with a soft anti-aliased edge of its own.
const EDGE = {
  /// How far inside the outline the strip reaches, in the units of the 24 grid.
  depth: 0.45,
  /// The blur the cut works on, in the same units.
  blur: 0.3,
  /// How much of a blurred straight edge's alpha lies `depth` inside it: the normal
  /// distribution at `depth / blur` (1.5) standard deviations.
  level: 0.9332,
  /// How steeply the cut turns clear into solid. Its inverse is the width of the soft edge, in
  /// alpha. It has to reach solid (1) where the blurred alpha is, which is 1 well inside.
  steep: 12,
};

/// A colour matrix that leaves alpha alone but sharpens it around `EDGE.level`, and zeroes the
/// colour.
const ERODED = [
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  EDGE.steep,
  0.5 - EDGE.steep * EDGE.level,
];

/// Everything a drawing points at, under ids of its own so no two copies share any.
function Definitions({
  id,
  drawing,
  look,
  lit,
  scale,
}: {
  id: string;
  drawing: Drawing;
  look: Look;
  lit: boolean;
  scale: number;
}) {
  return (
    <Defs>
      <LinearGradient id={`${id}-back`} x1="0" y1="0" x2="0" y2="24" gradientUnits="userSpaceOnUse">
        <Stop offset="0" stopColor={look.back[0]} stopOpacity={look.backOpacity} />
        <Stop offset="0.85" stopColor={look.back[1]} stopOpacity={look.backOpacity} />
      </LinearGradient>
      <LinearGradient
        id={`${id}-glass`}
        x1="0"
        y1="2"
        x2="0"
        y2="23"
        gradientUnits="userSpaceOnUse"
      >
        <Stop offset="0" stopColor={look.glass[0]} stopOpacity={look.glassOpacity[0]} />
        <Stop offset="1" stopColor={look.glass[1]} stopOpacity={look.glassOpacity[1]} />
      </LinearGradient>
      {lit && (
        <>
          <Filter id={`${id}-blur`} {...FILTER}>
            <FeGaussianBlur stdDeviation={1.15 * scale} />
          </Filter>
          <JellyFilter id={`${id}-jelly`} look={look} scale={scale} />
          <RimFilter id={`${id}-rim`} look={look} scale={scale} />
        </>
      )}
      <Mask id={`${id}-inside`} maskUnits="userSpaceOnUse" {...AREA}>
        <Parts parts={drawing.front} paint="#fff" />
        {drawing.hole && <Parts parts={drawing.hole} paint="#000" />}
        {look.cut && drawing.mark && <Parts parts={drawing.mark} paint="#000" />}
      </Mask>
      <Mask id={`${id}-outside`} maskUnits="userSpaceOnUse" {...AREA}>
        <Rect {...AREA} fill="#fff" />
        <Parts parts={drawing.front} paint="#000" />
        {drawing.hole && <Parts parts={drawing.hole} paint="#fff" />}
      </Mask>
    </Defs>
  );
}

/// Rounds the back shape off: shaded along the bottom, lit along the top.
function JellyFilter({ id, look, scale }: { id: string; look: Look; scale: number }) {
  return (
    <Filter id={id} {...FILTER}>
      <FeOffset in="SourceAlpha" dy="-1.6" result="up" />
      <FeComposite in="SourceAlpha" in2="up" operator="out" />
      <FeGaussianBlur stdDeviation={0.6 * scale} result="bottom" />
      <FeFlood floodColor={look.deep} floodOpacity={look.shade} />
      <FeComposite in2="bottom" operator="in" />
      <FeComposite in2="SourceAlpha" operator="in" result="shade" />
      <FeOffset in="SourceAlpha" dy=".9" result="down" />
      <FeComposite in="SourceAlpha" in2="down" operator="out" />
      <FeGaussianBlur stdDeviation={0.35 * scale} result="top" />
      <FeFlood floodColor="#fff" floodOpacity={look.light} />
      <FeComposite in2="top" operator="in" />
      <FeComposite in2="SourceAlpha" operator="in" result="light" />
      <FeMerge>
        <FeMergeNode in="SourceGraphic" />
        <FeMergeNode in="shade" />
        <FeMergeNode in="light" />
      </FeMerge>
    </Filter>
  );
}

/// The edge of the glass pane, drawn from its outline alone. The same filter as the web's, but
/// for how the strip along the outline is found: see `EDGE`.
function RimFilter({ id, look, scale }: { id: string; look: Look; scale: number }) {
  return (
    <Filter id={id} {...FILTER}>
      <FeGaussianBlur in="SourceAlpha" stdDeviation={EDGE.blur * scale} result="soft" />
      <FeColorMatrix in="soft" type="matrix" values={ERODED} result="inner" />
      <FeComposite in="SourceAlpha" in2="inner" operator="out" result="outline" />
      <FeFlood floodColor={look.edge} floodOpacity={look.edgeOpacity} />
      <FeComposite in2="outline" operator="in" result="edge" />
      <FeOffset in="SourceAlpha" dy="1" result="down" />
      <FeComposite in="SourceAlpha" in2="down" operator="out" />
      <FeGaussianBlur stdDeviation={0.28 * scale} result="topBand" />
      <FeFlood floodColor="#fff" floodOpacity={look.rimTop} />
      <FeComposite in2="topBand" operator="in" />
      <FeComposite in2="SourceAlpha" operator="in" result="top" />
      <FeOffset in="SourceAlpha" dy="-1.5" result="up" />
      <FeComposite in="SourceAlpha" in2="up" operator="out" />
      <FeGaussianBlur stdDeviation={0.55 * scale} result="bottomBand" />
      <FeFlood floodColor="#fff" floodOpacity={look.rimBottom} />
      <FeComposite in2="bottomBand" operator="in" />
      <FeComposite in2="SourceAlpha" operator="in" result="bottom" />
      <FeMerge>
        <FeMergeNode in="edge" />
        <FeMergeNode in="top" />
        <FeMergeNode in="bottom" />
      </FeMerge>
    </Filter>
  );
}

function Glint({ parts, look }: { parts: Part[]; look: Look }) {
  return (
    <G data-part="glint">
      {together(parts).map((run, index) => (
        // A drawing never changes, so a shine's place in it is its identity.
        // oxlint-disable-next-line react/no-array-index-key
        <Movable key={index} move={run[0].move}>
          {run.map(
            (part) =>
              part.kind === "path" && (
                <Path
                  key={part.d}
                  d={part.d}
                  transform={part.transform}
                  fill="none"
                  stroke="#fff"
                  strokeOpacity={look.glintOpacity}
                  strokeWidth={look.glintWidth}
                  strokeLinecap="round"
                />
              ),
          )}
        </Movable>
      ))}
    </G>
  );
}

/// The back shape, rounded off as one. See through sheets are each rounded off on their own,
/// so their edges show where they cross.
function Back({ id, parts, lit }: { id: string; parts: Part[]; lit: boolean }) {
  const sheets = parts.some((part) => part.opacity !== undefined)
    ? parts.map((part) => [part])
    : [parts];
  return sheets.map((sheet, index) => (
    // A drawing never changes, so a sheet's place in it is its identity.
    // oxlint-disable-next-line react/no-array-index-key
    <G key={index} filter={lit ? `url(#${id}-jelly)` : undefined}>
      <Parts parts={sheet} paint={`url(#${id}-back)`} />
    </G>
  ));
}

function GlassDrawing({
  id,
  drawing,
  look,
  lit,
  scale,
}: {
  id: string;
  drawing: Drawing;
  look: Look;
  lit: boolean;
  scale: number;
}) {
  const back = <Back id={id} parts={drawing.back} lit={lit} />;
  return (
    <>
      <Definitions id={id} drawing={drawing} look={look} lit={lit} scale={scale} />
      <G mask={`url(#${id}-outside)`}>{back}</G>
      <G mask={`url(#${id}-inside)`}>
        <G filter={lit ? `url(#${id}-blur)` : undefined} opacity={look.frost}>
          {back}
        </G>
        <Rect {...AREA} fill={`url(#${id}-glass)`} />
      </G>
      {lit && (
        <G data-part="rim" filter={`url(#${id}-rim)`}>
          <G mask={`url(#${id}-inside)`}>
            <Rect {...AREA} fill="#000" />
          </G>
        </G>
      )}
      {drawing.shine && <Glint parts={drawing.shine} look={look} />}
      {!look.cut && drawing.mark && (
        <>
          <G transform="translate(0 .5)" opacity={look.markShadow}>
            <Parts parts={drawing.mark} paint="#000" />
          </G>
          <G data-part="mark">
            <Parts parts={drawing.mark} paint={look.mark} />
          </G>
        </>
      )}
      {drawing.over && (
        <Movable move={drawing.overMove}>
          <Path
            d={drawing.over}
            fill="none"
            stroke={look.over}
            strokeWidth={drawing.overWidth ?? 1.9}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Movable>
      )}
    </>
  );
}

/// A drawing as glass, the same at every size.
function Picture({
  drawing,
  dance,
  ...props
}: GlassIconProps & { drawing: Drawing; dance?: Dance }) {
  const defaults = useContext(GlassContext);
  // React's ids carry punctuation that `url(#…)` can't hold.
  const id = `glass-${useId().replace(/[^\w-]/g, "")}`;
  const { theme, tone, strength, effects, color, size = 24, pressed, ...svg } = ownProps(props);
  const dancer = useDancer(dance, pressed, FRAMES, prefersLessMotion);
  const { lit, look, layers } = plan(
    drawing,
    { theme, tone, strength, effects, color, size },
    defaults,
    false,
  );
  const scale = pointsPerUnit(size);
  const picture = layers.map((layer, at) => (
    <GlassDrawing
      // A drawing never changes, so a layer's place in it is its identity.
      // oxlint-disable-next-line react/no-array-index-key
      key={at}
      id={`${id}${layer.suffix}`}
      drawing={layer.drawing}
      look={layer.look}
      lit={lit}
      scale={scale}
    />
  ));
  return (
    <IconFrame {...svg} size={size} name={drawing.name}>
      <DanceContext.Provider value={dancer}>
        {drawing.badge ? (
          <Badged id={id} badge={drawing.badge} paint={look.badge}>
            {picture}
          </Badged>
        ) : (
          picture
        )}
      </DanceContext.Provider>
    </IconFrame>
  );
}

/// A component for a drawing. `dance` is what its parts do when it is pressed.
export function createGlassIcon(source: Drawing, dance?: Dance): GlassIcon {
  const drawing = movable(source);
  function Icon(props: GlassIconProps) {
    return <Picture {...props} drawing={drawing} dance={dance} />;
  }
  Icon.displayName = `GlassIcon(${drawing.name})`;
  return Icon;
}
