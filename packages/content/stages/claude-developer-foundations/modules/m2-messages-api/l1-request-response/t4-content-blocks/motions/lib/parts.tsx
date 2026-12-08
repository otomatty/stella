import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../../remotion/motions";

// 名前と色の対応は動画を通して固定する。thinking = 紫、text = 青、強調 = ピンク。
export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const gray = "#DDDDE2";
export const ink = "#0E0E10";
export const red = "#E5342B";
export const mono = "JetBrains Mono";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const noLig = { fontVariantLigatures: "none" } as const;

export function Diagram({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {children}
    </svg>
  );
}

export function useSeconds() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
}

export function useBeatProgress(beats: MotionProps["beats"]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = beatElapsed(beats, frame, fps);
  return (index: number, duration = 0.45, delay = 0) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 1.2) : 1;
    return interpolate(elapsed(index), [delay * pace, (delay + duration) * pace], [0, 1], clamp);
  };
}

/** 入るときだけ 0.94 → 1。 */
export function appear(x: number, y: number, p: number) {
  return `translate(${x} ${y}) scale(${0.94 + 0.06 * p}) translate(${-x} ${-y})`;
}

export const widthOf = (text: string, font: number) =>
  Array.from(text).reduce((s, c) => s + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * font;

// ---- 応答の content (右側の図) ----
export type Kind = "thinking" | "text";
export const BLOCKS: { kind: Kind; body: string }[] = [
  { kind: "thinking", body: "..." },
  { kind: "text", body: "期限は金曜です。" },
  { kind: "text", body: "返送先は窓口です。" },
];
export const FIG = { x: 1060, w: 800, h: 100 };
export const kindColor = (k: Kind) => (k === "thinking" ? violet : blue);

export type CardGeom = { x: number; y: number; w: number; h: number; font: number };
export const bigCards: CardGeom[] = [220, 340, 460].map((y) => ({
  x: FIG.x,
  y,
  w: FIG.w,
  h: FIG.h,
  font: 34,
}));

export function BlockCard({
  index,
  geom = bigCards[index],
  show = 1,
  dim = 0,
  ring = 0,
  bodyRing = 0,
  dashed = 0,
}: {
  index: number;
  geom?: CardGeom;
  show?: number;
  dim?: number;
  ring?: number;
  bodyRing?: number;
  dashed?: number;
}) {
  const { kind, body } = BLOCKS[index];
  const { x, y, w, h, font } = geom;
  const tag = `type: "${kind}"`;
  const tagFont = Math.round(font * 0.7);
  const tagW = widthOf(tag, tagFont) + 28;
  const bodyX = x + 20 + tagW + 28;
  const mid = y + h / 2;
  return (
    <g opacity={show * (1 - dim * 0.7)} transform={appear(x + w / 2, mid, show)}>
      <rect x={x} y={y} width={w} height={h} rx={18} fill={kindColor(kind)} />
      <rect x={x + 20} y={mid - 20} width={tagW} height={40} rx={10} fill="#FFFFFF" />
      <text
        x={x + 20 + tagW / 2}
        y={mid + 8}
        textAnchor="middle"
        fontFamily={mono}
        fontSize={tagFont}
        fill={kindColor(kind)}
        style={noLig}
      >
        {tag}
      </text>
      <text
        x={bodyX}
        y={mid + font * 0.35}
        fontSize={font}
        fontWeight={600}
        fill="#FFFFFF"
        fontFamily={kind === "text" ? "Noto Sans JP" : mono}
      >
        {body}
      </text>
      <rect
        x={bodyX - 12}
        y={mid - font * 0.75}
        width={widthOf(body, font) + 24}
        height={font * 1.5}
        rx={10}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={bodyRing}
      />
      <rect
        x={x - 8}
        y={y - 8}
        width={w + 16}
        height={h + 16}
        rx={24}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        strokeDasharray={dashed ? "14 10" : undefined}
        opacity={Math.max(ring, dashed)}
      />
    </g>
  );
}

export function ContentFrame({
  x = FIG.x - 20,
  y0 = 200,
  y1 = 580,
  w = FIG.w + 40,
  show = 1,
}: {
  x?: number;
  y0?: number;
  y1?: number;
  w?: number;
  show?: number;
}) {
  return (
    <g opacity={show}>
      <text x={x} y={y0 - 14} fontFamily={mono} fontSize={30} style={noLig}>
        response.content
      </text>
      <rect
        x={x}
        y={y0}
        width={w}
        height={y1 - y0}
        rx={26}
        fill="none"
        stroke={gray}
        strokeWidth={5}
      />
    </g>
  );
}

export function StaffScreen({
  x = FIG.x,
  y = 690,
  w = FIG.w,
  h = 260,
  lines = [],
  ghost = 0,
  cross = 0,
}: {
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  lines?: { text: string; show: number; color?: string }[];
  ghost?: number;
  cross?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={22} fill="#F1F1F4" />
      <text x={x + 28} y={y + 40} fontSize={26} fontWeight={600} fill={ink}>
        店員向けの画面
      </text>
      <rect x={x + 24} y={y + 58} width={w - 48} height={h - 82} rx={14} fill="#FFFFFF" />
      {lines.map((l, i) => (
        <text
          key={l.text}
          x={x + 52}
          y={y + 112 + i * 56}
          fontSize={34}
          fill={l.color ?? ink}
          opacity={l.show}
        >
          {l.text}
        </text>
      ))}
      <rect
        x={x + 44}
        y={y + 134}
        width={w - 90}
        height={44}
        rx={10}
        fill="none"
        stroke={gray}
        strokeWidth={4}
        strokeDasharray="12 8"
        opacity={ghost}
      />
      <g opacity={cross} stroke={red} strokeWidth={9} strokeLinecap="round">
        <path d={`M ${x + w - 130} ${y + 100} l 56 56 M ${x + w - 74} ${y + 100} l -56 56`} />
      </g>
    </g>
  );
}
