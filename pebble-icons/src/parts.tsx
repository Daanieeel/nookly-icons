/// The few shapes icons are made of, as data, so one drawing can be painted more than once: as a
/// shape, as a mask that cuts through other shapes, and as an outline.

/// The area masks work on, wide enough for shapes that reach past the grid.
export const AREA = { x: -5, y: -5, width: 34, height: 34 };

export type Part = (
  | {
      kind: "rect";
      x: number;
      y: number;
      width: number;
      height: number;
      radius: number;
      transform?: string;
    }
  | { kind: "circle"; cx: number; cy: number; r: number; transform?: string }
  | { kind: "path"; d: string; transform?: string }
  /// A stroked path with round ends.
  | { kind: "line"; d: string; width: number; transform?: string }
) & {
  /// A sheet of a stack, drawn behind the front shape. How see through it was is not kept, only
  /// that it is a sheet of its own, so a gap is cut between sheets.
  opacity?: number;
};

export const rect = (
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  transform?: string,
): Part => ({ kind: "rect", x, y, width, height, radius, transform });

export const circle = (cx: number, cy: number, r: number, transform?: string): Part => ({
  kind: "circle",
  cx,
  cy,
  r,
  transform,
});

export const path = (d: string, transform?: string): Part => ({ kind: "path", d, transform });

export const line = (d: string, width: number, transform?: string): Part => ({
  kind: "line",
  d,
  width,
  transform,
});

/// The same part as a sheet of its own.
export const sheer = (opacity: number, part: Part): Part => ({ ...part, opacity });

export interface Paint {
  fill?: string;
  fillOpacity?: number;
  /// An outline of this colour around a shape.
  stroke?: string;
  strokeWidth?: number;
}

function Drawn({ part, paint, grow }: { part: Part; paint: Paint; grow: number }) {
  const { fill, fillOpacity, stroke, strokeWidth } = paint;
  const { transform } = part;
  const shape = { fill, fillOpacity, stroke, strokeWidth, strokeLinejoin: "round" as const, transform };
  switch (part.kind) {
    case "rect":
      return (
        <rect
          x={part.x}
          y={part.y}
          width={part.width}
          height={part.height}
          rx={part.radius}
          {...shape}
        />
      );
    case "circle":
      return <circle cx={part.cx} cy={part.cy} r={part.r} {...shape} />;
    case "path":
      return <path d={part.d} {...shape} />;
    case "line":
      return (
        <path
          d={part.d}
          fill="none"
          stroke={stroke ?? fill}
          strokeWidth={part.width + grow}
          strokeLinecap="round"
          strokeLinejoin="round"
          transform={transform}
        />
      );
  }
}

/// Parts in one paint. A line is a stroke in the paint's `stroke`, or else its `fill`; `grow`
/// makes it that much wider, for a mask that has to reach past an outline.
export function Parts({
  parts,
  paint,
  grow = 0,
}: {
  parts: readonly Part[];
  paint: Paint;
  grow?: number;
}) {
  return parts.map((part, at) => (
    // A drawing never changes, so a part's place in it is its identity.
    // oxlint-disable-next-line react/no-array-index-key
    <Drawn key={at} part={part} paint={paint} grow={grow} />
  ));
}
