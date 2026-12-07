import type { ReactNode } from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, codePaneHeight } from "../../../../../../../../remotion/lib/code-pane";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../../remotion/motions";
import customerPng from "../../assets/art/customer.png";
import robotPng from "../../assets/art/robot.png";

// 同じ名前は同じ色: 青 = 利用者側・資料、紫 = system・指示、ピンク = 強調、琥珀 = 例・タグ。
export const colors = {
  blue: "#2563EB",
  violet: "#8330C7",
  pink: "#E62F9A",
  amber: "#D97706",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  red: "#E5342B",
  green: "#16A34A",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

export function progress(time: number, delay = 0, duration = 0.5) {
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

export type Ln = string | { t: string; c?: string; mono?: boolean; b?: boolean };

/** 中央そろえの行。原点が全体の中心。 */
export function Lines({
  lines,
  size = 30,
  gap = 1.5,
  x = 0,
  y = 0,
  anchor = "middle",
}: {
  lines: readonly Ln[];
  size?: number;
  gap?: number;
  x?: number;
  y?: number;
  anchor?: "middle" | "start";
}) {
  return (
    <g>
      {lines.map((l, i) => {
        const o = typeof l === "string" ? { t: l } : l;
        return (
          <text
            // biome-ignore lint/suspicious/noArrayIndexKey: 行の位置が識別子
            key={`${i}-${o.t}`}
            x={x}
            y={y + (i - (lines.length - 1) / 2) * size * gap + size * 0.35}
            textAnchor={anchor}
            fontSize={size}
            fontFamily={o.mono ? MONO : undefined}
            fontWeight={o.b ? 700 : 500}
            fill={o.c ?? colors.ink}
            style={{ whiteSpace: "pre" }}
          >
            {o.t}
          </text>
        );
      })}
    </g>
  );
}

/** 札。原点が中心。title は枠の上の小さな見出し。 */
export function Card({
  w,
  h,
  title,
  color = colors.gray,
  lines,
  size = 30,
  fill = "white",
  dashed = false,
  anchor = "middle",
  titleColor,
}: {
  w: number;
  h: number;
  title?: string;
  color?: string;
  lines?: readonly Ln[];
  size?: number;
  fill?: string;
  dashed?: boolean;
  anchor?: "middle" | "start";
  titleColor?: string;
}) {
  return (
    <g>
      {title ? (
        <text
          x={-w / 2 + 6}
          y={-h / 2 - 16}
          fontSize={28}
          fontWeight={700}
          fill={titleColor ?? color}
        >
          {title}
        </text>
      ) : null}
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={18}
        fill={fill}
        stroke={color}
        strokeWidth={5}
        strokeDasharray={dashed ? "10 8" : undefined}
      />
      {lines ? (
        <Lines lines={lines} size={size} anchor={anchor} x={anchor === "start" ? -w / 2 + 28 : 0} />
      ) : null}
    </g>
  );
}

export function Chip({
  text,
  color,
  solid = false,
  font = 28,
  mono = false,
}: {
  text: string;
  color: string;
  solid?: boolean;
  font?: number;
  mono?: boolean;
}) {
  const w =
    Array.from(text).reduce((s, c) => s + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * font + 44;
  return (
    <g>
      <rect
        x={-w / 2}
        y={-font * 0.95}
        width={w}
        height={font * 1.9}
        rx={14}
        fill={solid ? color : "white"}
        stroke={color}
        strokeWidth={4}
      />
      <text
        y={font * 0.35}
        textAnchor="middle"
        fontSize={font}
        fontWeight={600}
        fontFamily={mono ? MONO : undefined}
        fill={solid ? "white" : colors.ink}
      >
        {text}
      </text>
    </g>
  );
}

export type Pt = { x: number; y: number };

export function Arrow({
  from,
  to,
  color,
  draw = 1,
  width = 7,
}: {
  from: Pt;
  to: Pt;
  color: string;
  draw?: number;
  width?: number;
}) {
  const a = Math.atan2(to.y - from.y, to.x - from.x);
  const end = { x: from.x + (to.x - from.x) * draw, y: from.y + (to.y - from.y) * draw };
  const head = (d: number) => `${end.x - 26 * Math.cos(a + d)} ${end.y - 26 * Math.sin(a + d)}`;
  return (
    <g
      opacity={draw > 0 ? 1 : 0}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M ${from.x} ${from.y} L ${end.x} ${end.y}`} />
      <path d={`M ${head(0.5)} L ${end.x} ${end.y} L ${head(-0.5)}`} opacity={draw >= 1 ? 1 : 0} />
    </g>
  );
}

export function Mark({ kind, color }: { kind: "ok" | "ng"; color?: string }) {
  return kind === "ok" ? (
    <circle r={22} fill="none" stroke={color ?? colors.green} strokeWidth={6} />
  ) : (
    <path
      d="M -18 -18 L 18 18 M 18 -18 L -18 18"
      fill="none"
      stroke={color ?? colors.red}
      strokeWidth={6}
      strokeLinecap="round"
    />
  );
}

/** 利用者 (青いシャツ)。cx は体の中心、bottom は足元の y。 */
export function Customer({ cx, bottom, s }: { cx: number; bottom: number; s: number }) {
  const size = 1024 * s;
  return (
    <foreignObject x={cx - 511.5 * s} y={bottom - 1023 * s} width={size} height={size}>
      <Img src={customerPng} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}

/** Claude (ロボット) と机。cx は体の中心、bottom は机の上面の y。 */
export function Robot({ cx, bottom, s }: { cx: number; bottom: number; s: number }) {
  const size = 1024 * s;
  return (
    <g>
      <foreignObject x={cx - 512 * s} y={bottom - 790 * s} width={size} height={size}>
        <Img src={robotPng} alt="" style={{ display: "block", width: size, height: size }} />
      </foreignObject>
      <rect
        x={cx - 330 * s - 40}
        y={bottom}
        width={660 * s + 80}
        height={26}
        rx={13}
        fill={colors.gray}
      />
      <text
        x={cx}
        y={bottom + 70}
        textAnchor="middle"
        fontSize={30}
        fontWeight={700}
        fill={colors.violet}
      >
        Claude
      </text>
    </g>
  );
}

export type El = {
  at: number;
  x: number;
  y: number;
  node: ReactNode;
  /** この文で薄くする (outTo = 残る濃さ。0 で消える)。 */
  out?: number;
  outTo?: number;
};
export type Arr = { at: number; from: Pt; to: Pt; color: string; out?: number; width?: number };
export type CodeSpec = {
  lines: readonly string[];
  x?: number;
  y?: number;
  width?: number;
  fontSize?: number;
  /** 文ごとに明るくする行。null は変えない。 */
  lit?: readonly (readonly number[] | null)[];
  underlines?: readonly { line: number; text: string; color: string; beat: number; nth?: number }[];
  swaps?: readonly { line: number; to: string; beat: number }[];
};
export type ChoiceSpec = {
  lines: readonly (readonly string[])[];
  /** 各選択肢が出る文。省くと最初から出ている。 */
  show?: readonly number[];
  /** 答えと誤りの印。 */
  marks?: readonly { index: number; kind: "ok" | "ng"; at: number }[];
};

export function Choices({ spec, at }: { spec: ChoiceSpec; at: (i: number) => number }) {
  return (
    <g>
      {spec.lines.map((lines, i) => {
        const show = spec.show?.[i];
        const amount = show === undefined ? 1 : progress(at(show), 0.1, 0.4);
        const mark = spec.marks?.find((m) => m.index === i);
        const m = mark ? progress(at(mark.at), 0.2, 0.3) : 0;
        const bad = mark?.kind === "ng" ? m : 0;
        return (
          <Appear
            key={lines.join("")}
            x={1560}
            y={300 + i * 215}
            amount={amount}
            opacity={1 - bad * 0.55}
          >
            <rect x={-320} y={-88} width={640} height={176} rx={18} fill={colors.gray} />
            <circle cx={-270} r={26} fill={colors.violet} />
            <text x={-270} y={10} textAnchor="middle" fontSize={30} fontWeight={700} fill="white">
              {"ABC"[i]}
            </text>
            <Lines lines={lines} size={28} anchor="start" x={-224} gap={1.45} />
            {mark ? (
              <g transform="translate(284 0)" opacity={m}>
                <Mark kind={mark.kind} />
              </g>
            ) : null}
          </Appear>
        );
      })}
    </g>
  );
}

export type FigureProps = MotionProps & {
  code?: CodeSpec;
  els?: readonly El[];
  arrows?: readonly Arr[];
  art?: { customer?: Pt & { s: number }; robot?: Pt & { s: number } };
  choices?: ChoiceSpec;
};

/** 左にコード、右に図、または絵と札を並べる、この動画の共通の場面。文ごとの動きは設定で決める。 */
export function FigureScene({ beats, code, els = [], arrows = [], art, choices }: FigureProps) {
  const at = useBeats(beats);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const opacityOf = (out: number | undefined, outTo = 0) =>
    out === undefined ? 1 : 1 - (1 - outTo) * progress(at(out), 0, 0.3);
  const fontSize = code?.fontSize ?? 28;
  const cx = (code?.x ?? 24) + (code?.width ?? 976) / 2;
  const cy = (code?.y ?? 300) + (code ? codePaneHeight(code.lines.length, fontSize) : 0) / 2;
  return (
    <Stage>
      {art?.customer ? (
        <Appear x={art.customer.x} y={art.customer.y} amount={progress(at(0), 0, 0.5)}>
          <g transform={`translate(${-art.customer.x} ${-art.customer.y})`}>
            <Customer cx={art.customer.x} bottom={art.customer.y} s={art.customer.s} />
          </g>
        </Appear>
      ) : null}
      {art?.robot ? (
        <Appear x={art.robot.x} y={art.robot.y} amount={progress(at(0), 0.1, 0.5)}>
          <g transform={`translate(${-art.robot.x} ${-art.robot.y})`}>
            <Robot cx={art.robot.x} bottom={art.robot.y} s={art.robot.s} />
          </g>
        </Appear>
      ) : null}
      {code ? (
        <Appear x={cx} y={cy} amount={progress(at(0), 0, 0.5)}>
          <g transform={`translate(${-cx} ${-cy})`}>
            <CodePane
              lines={code.lines}
              x={code.x ?? 24}
              y={code.y ?? 300}
              width={code.width ?? 976}
              fontSize={fontSize}
              time={time}
              lit={(code.lit ?? []).flatMap((lines, i) =>
                lines ? [{ at: beats[i].start, lines: [...lines] }] : [],
              )}
              underlines={(code.underlines ?? []).map((u) => ({
                line: u.line,
                text: u.text,
                color: u.color,
                nth: u.nth,
                from: beats[u.beat].start,
              }))}
              swaps={(code.swaps ?? []).map((s) => ({
                line: s.line,
                to: s.to,
                at: beats[s.beat].start,
              }))}
            />
          </g>
        </Appear>
      ) : null}
      {els.map((e, i) => (
        <Appear
          // biome-ignore lint/suspicious/noArrayIndexKey: 設定の順が識別子
          key={i}
          x={e.x}
          y={e.y}
          amount={progress(at(e.at), 0.1, 0.4)}
          opacity={opacityOf(e.out, e.outTo)}
        >
          {e.node}
        </Appear>
      ))}
      {arrows.map((a, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: 設定の順が識別子
        <g key={i} opacity={opacityOf(a.out, 0.25)}>
          <Arrow
            from={a.from}
            to={a.to}
            color={a.color}
            width={a.width}
            draw={progress(at(a.at), 0.3, 0.5)}
          />
        </g>
      ))}
      {choices ? <Choices spec={choices} at={at} /> : null}
    </Stage>
  );
}
