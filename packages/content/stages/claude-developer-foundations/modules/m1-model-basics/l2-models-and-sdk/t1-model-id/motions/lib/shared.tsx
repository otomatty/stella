import type { CSSProperties, ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../../remotion/motions";

export const colors = {
  current: "#2563EB",
  next: "#8330C7",
  alias: "#DB2777",
  end: "#DC2626",
  ink: "#0E0E10",
  guide: "#B7B7BE",
} as const;
export const ids = {
  current: "claude-sonnet-4-6",
  next: "claude-sonnet-5",
  dated: "claude-haiku-4-5-20251001",
  alias: "claude-haiku-4-5",
} as const;
export const mono = '"JetBrains Mono", monospace';
export const tagWidth = 620;
export const tagHeight = 80;
export const idFontSize = 34;

export function progress(time: number, delay = 0, duration = 0.6) {
  return interpolate(time, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function useBeats(beats: MotionProps["beats"]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return beatElapsed(beats, frame, fps);
}

export function Stage({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        position: "relative",
        width: 1920,
        height: 1080,
        background: "white",
        color: colors.ink,
        fontFamily: '"Noto Sans JP", sans-serif',
      }}
    >
      {children}
    </div>
  );
}

export function Label({
  x,
  y,
  children,
  color = colors.ink,
  style,
}: {
  x: number;
  y: number;
  children: ReactNode;
  color?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        fontSize: 32,
        lineHeight: 1.5,
        whiteSpace: "nowrap",
        color,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** どの場面も同じ寸法・書体を使う。最長の日付つき ID も 1 行で収める。 */
export function IdTag({
  x,
  y,
  value,
  color,
  opacity = 1,
  strike = 0,
  icon,
  children,
}: {
  x: number;
  y: number;
  value: string;
  color: string;
  opacity?: number;
  strike?: number;
  icon?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: tagWidth,
        height: tagHeight,
        boxSizing: "border-box",
        border: `3px solid ${color}`,
        borderRadius: 12,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        fontFamily: mono,
        fontSize: idFontSize,
        whiteSpace: "nowrap",
        color,
        opacity,
      }}
    >
      {icon && (
        <span style={{ display: "flex", flexShrink: 0, width: 36, height: 44 }}>{icon}</span>
      )}
      {children ?? value}
      <div
        style={{
          position: "absolute",
          left: 24,
          top: 38,
          width: (tagWidth - 48) * strike,
          height: 4,
          background: colors.ink,
        }}
      />
    </div>
  );
}

export function Lines({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={960}
      viewBox="0 0 1920 960"
      style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
    >
      {children}
    </svg>
  );
}

export function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = colors.ink,
  opacity = 1,
  dashed = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  opacity?: number;
  dashed?: boolean;
}) {
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <g opacity={opacity} stroke={color} strokeWidth={4} fill="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} strokeDasharray={dashed ? "12 12" : undefined} />
      <path d="M -16 -9 L 0 0 L -16 9" transform={`translate(${x2} ${y2}) rotate(${angle})`} />
    </g>
  );
}

export function Snapshot({
  x,
  y,
  name,
  color,
  opacity = 1,
  dashed = false,
  width = 440,
}: {
  x: number;
  y: number;
  name: string;
  color: string;
  opacity?: number;
  dashed?: boolean;
  width?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height: 180,
        boxSizing: "border-box",
        border: `4px ${dashed ? "dashed" : "solid"} ${color}`,
        borderRadius: 12,
        opacity,
        color,
        textAlign: "center",
      }}
    >
      <svg width={52} height={60} viewBox="0 0 52 60" style={{ marginTop: 24 }}>
        <path
          d="M 14 27 V 17 A 12 12 0 0 1 38 17 V 27"
          fill="none"
          stroke={color}
          strokeWidth={4}
        />
        <rect x={7} y={27} width={38} height={28} rx={4} fill={color} />
        <path d="M26 37 V46" stroke="white" strokeWidth={4} />
      </svg>
      <div style={{ fontSize: 32, marginTop: 12, whiteSpace: "nowrap" }}>{name}</div>
    </div>
  );
}

function IdPart({ text, label, split }: { text: string; label?: string; split: number }) {
  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        width: `${text.length}ch`,
        flexShrink: 0,
      }}
    >
      {text}
      {label && (
        <>
          <span
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 72,
              height: 24,
              border: `3px solid ${colors.current}`,
              borderTop: 0,
              boxSizing: "border-box",
              opacity: split,
            }}
          />
          <span
            style={{
              position: "absolute",
              left: "50%",
              top: 110,
              transform: "translateX(-50%)",
              fontFamily: '"Noto Sans JP", sans-serif',
              fontSize: 30,
              lineHeight: 1.5,
              opacity: split,
            }}
          >
            {label}
          </span>
        </>
      )}
    </span>
  );
}

/** model-field と lifecycle で同じ注文サポートとリクエストを使う。 */
export function Request({
  arrival = 1,
  reveal = 1,
  split = 0,
  strike = 0,
  replacement = 0,
  y = 300,
}: {
  arrival?: number;
  reveal?: number;
  split?: number;
  strike?: number;
  replacement?: number;
  y?: number;
}) {
  return (
    <>
      <Label x={140} y={y + 120} style={{ fontSize: 38 }}>
        注文サポート
      </Label>
      <Label x={1550} y={y + 120} style={{ fontSize: 42 }}>
        Claude
      </Label>
      <Lines>
        <Arrow
          x1={395}
          y1={y + 150}
          x2={500 + (arrival - 1) * 60}
          y2={y + 150}
          color={colors.guide}
        />
        <Arrow x1={1420} y1={y + 150} x2={1515} y2={y + 150} />
      </Lines>
      <div
        style={{ opacity: 0.4 + arrival * 0.6, transform: `translateX(${(arrival - 1) * 60}px)` }}
      >
        <Lines>
          <rect
            x={500}
            y={y}
            width={920}
            height={320}
            rx={16}
            stroke={colors.guide}
            strokeWidth={3}
            fill="none"
          />
          <line x1={550} y1={y + 65} x2={1100} y2={y + 65} stroke={colors.guide} strokeWidth={3} />
          <line
            x1={550}
            y1={y + 255}
            x2={1040}
            y2={y + 255}
            stroke={colors.guide}
            strokeWidth={3}
            opacity={split > 0 || replacement > 0 ? 0 : 1}
          />
        </Lines>
        <Label x={500} y={y - 65}>
          リクエスト
        </Label>
        <Label x={550} y={y + 118} style={{ fontFamily: mono, fontSize: idFontSize }}>
          model:
        </Label>
        <IdTag
          x={730}
          y={y + 100}
          value={ids.current}
          color={colors.current}
          opacity={reveal * (1 - strike * 0.55)}
          strike={strike}
        >
          <span style={{ display: "inline-flex", lineHeight: 1.5 }}>
            <IdPart text={'"'} split={split} />
            <IdPart text={ids.current.slice(0, -4)} label="名前" split={split} />
            <IdPart text="-" split={split} />
            <IdPart text={ids.current.slice(-3)} label="バージョンの番号" split={split} />
            <IdPart text={'"'} split={split} />
          </span>
        </IdTag>
        <IdTag x={730} y={y + 210} value={ids.next} color={colors.next} opacity={replacement}>
          {`"${ids.next}"`}
        </IdTag>
      </div>
    </>
  );
}
