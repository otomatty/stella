import type { ReactNode } from "react";

export const ink = "#0E0E10";
export const error = "#DC2626";
export const palette = {
  指示: "#475569",
  会話: "#2563EB",
  資料: "#8330C7",
  返信: "#DB2777",
} as const;
export type BlockName = keyof typeof palette;

export function Label({
  x,
  y,
  children,
  size = 30,
  color = ink,
  opacity = 1,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  color?: string;
  opacity?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        fontSize: size,
        color,
        opacity,
        whiteSpace: "nowrap",
        lineHeight: 1.5,
      }}
    >
      {children}
    </div>
  );
}

export function Frame({
  x = 180,
  y,
  width = 1560,
  height = 140,
  children,
  opacity = 1,
}: {
  x?: number;
  y: number;
  width?: number;
  height?: number;
  children?: ReactNode;
  opacity?: number;
}) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width, height, opacity }}>
      {children}
      <div
        style={{
          position: "absolute",
          inset: 0,
          border: `4px solid ${ink}`,
          borderRadius: 12,
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

export function Block({
  name,
  x,
  y = 16,
  width,
  height = 108,
  detail,
  opacity = 1,
  fill = 1,
  dashed = false,
}: {
  name: BlockName;
  x: number;
  y?: number;
  width: number;
  height?: number;
  detail?: string;
  opacity?: number;
  fill?: number;
  dashed?: boolean;
}) {
  const color = palette[name];
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        opacity,
        border: `3px ${dashed ? "dashed" : "solid"} ${color}`,
        borderRadius: 10,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: color,
          borderRadius: 6,
          transformOrigin: "left",
          transform: `scaleX(${fill})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          whiteSpace: "nowrap",
          fontSize: 30,
          fontWeight: 700,
          color: fill >= 1 ? "white" : color,
        }}
      >
        {/* 書き込み中も札を読めるように、文字の後ろだけ白を敷く。 */}
        <span style={{ background: fill < 1 ? "white" : undefined, padding: "0 8px" }}>{name}</span>
        {detail && (
          <span
            style={{
              background: fill < 1 ? "white" : undefined,
              padding: "0 6px",
              fontSize: 20,
              fontWeight: 500,
            }}
          >
            {detail}
          </span>
        )}
      </div>
    </div>
  );
}

export function Ruler({
  x = 180,
  y,
  width = 1560,
  opacity = 1,
  capacity = false,
}: {
  x?: number;
  y: number;
  width?: number;
  opacity?: number;
  capacity?: boolean;
}) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width, opacity }}>
      <div style={{ borderTop: `2px solid ${ink}` }} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: (i * width) / 10,
            top: 0,
            height: i % 5 === 0 ? 20 : 10,
            borderLeft: `2px solid ${ink}`,
          }}
        />
      ))}
      <Label x={0} y={26} size={26}>
        0
      </Label>
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 26,
          textAlign: "right",
          whiteSpace: "nowrap",
          fontSize: 26,
        }}
      >
        {capacity ? "最大 100 万トークン" : "枠の上限"}
        {capacity && <div style={{ fontSize: 22 }}>モデルによる</div>}
      </div>
    </div>
  );
}

export function Note() {
  return (
    <Label x={1460} y={892} size={22}>
      図は簡略化しています
    </Label>
  );
}
