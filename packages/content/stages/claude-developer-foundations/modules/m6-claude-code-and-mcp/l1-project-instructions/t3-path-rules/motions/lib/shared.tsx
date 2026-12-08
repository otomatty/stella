import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../../remotion/motions";

// 名前と色の対応は動画 1 本で 2〜3 色。強調はピンクの枠だけ。
export const colors = {
  blue: "#2563EB",
  violet: "#8330C7",
  pink: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F4F4F6",
  ink: "#0E0E10",
  green: "#16A34A",
  red: "#E5342B",
  muted: "#5C5C66",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

export function progress(time: number, delay = 0, duration = 0.5) {
  return interpolate(time, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/** 文 i が始まってからの秒数。 */
export function useBeats(beats: MotionProps["beats"]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = beatElapsed(beats, frame, fps);
  return (index: number) => elapsed(index);
}

/** 絵を決める時刻 (秒)。コードの枠の強調や下線に渡す。 */
export function useSeconds() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
}

export function Stage({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      aria-hidden="true"
      style={{ background: "white", fontFamily: '"Noto Sans JP", sans-serif' }}
    >
      {children}
    </svg>
  );
}

/** 入るときだけ 0.94 → 1。消えるときは opacity だけを変える。 */
export function Appear({
  x = 0,
  y = 0,
  amount = 1,
  opacity = 1,
  children,
}: {
  x?: number;
  y?: number;
  amount?: number;
  opacity?: number;
  children: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`} opacity={amount * opacity}>
      {children}
    </g>
  );
}

const advance = (char: string) => (/^[\x20-\x7e]$/u.test(char) ? 0.6 : 1);
export const widthOf = (text: string, font: number) =>
  Array.from(text).reduce((sum, char) => sum + advance(char), 0) * font;

/** 枠 [x, y, 幅, 高さ] をピンクで囲む。 */
export function Ring({
  box,
  amount,
  radius = 14,
}: {
  box: readonly [number, number, number, number];
  amount: number;
  radius?: number;
}) {
  const [x, y, w, h] = box;
  return (
    <rect
      x={x - 6}
      y={y - 6}
      width={w + 12}
      height={h + 12}
      rx={radius}
      fill="none"
      stroke={colors.pink}
      strokeWidth={5}
      opacity={amount}
    />
  );
}

/**
 * 場面の部品。show 文で出て、hide 文で薄くなる (opacity だけ)。show が負なら最初から出ている。
 * ring は from 文から to 文までピンクの枠、dim は from 文から to 文まで薄くする。
 * 数は文の番号 (部品の beats の番号。term・dialog の文は数えない)。
 */
export type Item = {
  show: number;
  delay?: number;
  hide?: number;
  x?: number;
  y?: number;
  ring?: { box: readonly [number, number, number, number]; from: number; to?: number; r?: number };
  dim?: { from: number; to?: number; level?: number };
  children: ReactNode;
};

export function Board({
  beats,
  items,
  children,
}: {
  beats: MotionProps["beats"];
  items: readonly Item[];
  children?: ReactNode;
}) {
  const at = useBeats(beats);
  return (
    <Stage>
      {children}
      {items.map((it, i) => {
        const amount = it.show < 0 ? 1 : progress(at(it.show), it.delay ?? 0, 0.45);
        const gone = it.hide === undefined ? 0 : progress(at(it.hide), 0, 0.3);
        const dim = it.dim
          ? progress(at(it.dim.from), 0, 0.3) *
            (it.dim.to === undefined ? 1 : 1 - progress(at(it.dim.to), 0, 0.3)) *
            (1 - (it.dim.level ?? 0.35))
          : 0;
        const ring = it.ring
          ? progress(at(it.ring.from), 0.1, 0.3) *
            (it.ring.to === undefined ? 1 : 1 - progress(at(it.ring.to), 0, 0.25))
          : 0;
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: 部品の並びが識別子
          <g key={i} opacity={1 - gone}>
            <Appear x={it.x ?? 0} y={it.y ?? 0} amount={amount} opacity={1 - dim}>
              {it.children}
            </Appear>
            {it.ring ? (
              <g opacity={amount}>
                <Ring box={it.ring.box} amount={ring} radius={it.ring.r} />
              </g>
            ) : null}
          </g>
        );
      })}
    </Stage>
  );
}
