import type { CSSProperties, ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../../remotion/motions";

export const colors = {
  http: "#475569",
  sdk: "#2563EB",
  request: "#8330C7",
  error: "#DC2626",
  success: "#15803D",
  ink: "#0E0E10",
  guide: "#B7B7BE",
} as const;
export const mono = '"JetBrains Mono", monospace';
export const codeSize = 20;
export const lineHeight = 30;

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
        fontSize: 30,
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

export function CodeLine({
  x,
  y,
  children,
  style,
}: {
  x: number;
  y: number;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        fontFamily: mono,
        fontSize: codeSize,
        lineHeight: `${lineHeight}px`,
        whiteSpace: "pre",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** 組版を変えず、対象の実際の幅に枠を合わせる。 */
export function Highlight({
  children,
  amount = 0,
  color = colors.request,
}: {
  children: ReactNode;
  amount?: number;
  color?: string;
}) {
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      {children}
      <span
        style={{
          position: "absolute",
          inset: "-3px -4px",
          border: `2px solid ${color}`,
          borderRadius: 4,
          opacity: amount,
          pointerEvents: "none",
        }}
      />
    </span>
  );
}

export function Lines({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={960}
      viewBox="0 0 1920 960"
      style={{ position: "absolute", left: 0, top: 0 }}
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
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  opacity?: number;
}) {
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <g opacity={opacity} stroke={color} strokeWidth={3} fill="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <path d="M -12 -7 L 0 0 L -12 7" transform={`translate(${x2} ${y2}) rotate(${angle})`} />
    </g>
  );
}

export function IllustrationNote() {
  return (
    <Label x={1560} y={906} color={colors.http} style={{ fontSize: 22 }}>
      図は説明用です
    </Label>
  );
}
