import type { ReactNode } from "react";
import { CodePane, type CodeLit } from "../../../../../../../../remotion/lib/code-pane";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats, useSeconds } from "./shared";

// 同じ名前は同じ色。強調 (枠) はピンク。
export const C = {
  blue: "#2563EB",
  violet: "#8330C7",
  accent: "#E62F9A",
  amber: "#D97706",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  red: RED,
  green: GREEN,
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

/** 札。中心 (x, y)・幅 w・高さ h。b 文目に出て、end 文目に消え、dim 文目に薄くなる。 */
export type NodeSpec = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  text: string[];
  color: string;
  b: number;
  end?: number;
  dim?: number;
  solid?: boolean;
  dashed?: boolean;
  mono?: boolean;
  font?: number;
  label?: string;
};
export type ArrowSpec = {
  from: [number, number];
  to: [number, number];
  color: string;
  b: number;
  end?: number;
  width?: number;
};
export type MarkSpec = {
  x: number;
  y: number;
  kind: "cross" | "check";
  b: number;
  end?: number;
};
export type TextSpec = {
  x: number;
  y: number;
  text: string;
  b: number;
  end?: number;
  size?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
  bold?: boolean;
  mono?: boolean;
};
export type CodeSpec = {
  lines: string[];
  /** 文ごとに明るくする行。省くと前の文のまま。 */
  lit: (number[] | undefined)[];
  underlines?: {
    line: number;
    text: string;
    color: string;
    b: number;
    end?: number;
    nth?: number;
  }[];
  swaps?: { line: number; to: string; b: number }[];
  x?: number;
  y?: number;
  width?: number;
  fontSize?: number;
};

export type Ctx = { at: (i: number) => number; time: number };

function Arrow({ spec, draw }: { spec: ArrowSpec; draw: number }) {
  const [x1, y1] = spec.from;
  const [x2, y2] = spec.to;
  const x = x1 + (x2 - x1) * draw;
  const y = y1 + (y2 - y1) * draw;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 22;
  const p = (a: number) => `${x - Math.cos(angle + a) * head} ${y - Math.sin(angle + a) * head}`;
  return (
    <g
      fill="none"
      stroke={spec.color}
      strokeWidth={spec.width ?? 6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M ${x1} ${y1} L ${x} ${y}`} />
      <path d={`M ${p(0.5)} L ${x} ${y} L ${p(-0.5)}`} />
    </g>
  );
}

function Mark({ kind }: { kind: "cross" | "check" }) {
  return kind === "cross" ? (
    <path
      d="M -22 -22 L 22 22 M 22 -22 L -22 22"
      fill="none"
      stroke={RED}
      strokeWidth={8}
      strokeLinecap="round"
    />
  ) : (
    <circle r={26} fill="white" stroke={GREEN} strokeWidth={7} />
  );
}

export function Diagram({
  beats,
  seconds,
  code,
  nodes = [],
  arrows = [],
  marks = [],
  texts = [],
  focus = [],
  back,
  front,
}: {
  beats: MotionProps["beats"];
  seconds?: number[];
  code?: CodeSpec;
  nodes?: NodeSpec[];
  arrows?: ArrowSpec[];
  marks?: MarkSpec[];
  texts?: TextSpec[];
  /** 文ごとにピンクの枠で囲む札の id。指定した文だけ。 */
  focus?: (string | undefined)[];
  back?: (ctx: Ctx) => ReactNode;
  front?: (ctx: Ctx) => ReactNode;
}) {
  const time = useSeconds();
  const at = useBeats(beats, seconds ?? beats.map(() => 2.4));
  let cur = -1;
  beats.forEach((beat, i) => {
    if (time >= beat.start) cur = i;
  });
  const focusId = cur >= 0 ? focus[cur] : undefined;
  const show = (b: number, end?: number) =>
    progress(at(b), 0, 0.4) * (end === undefined ? 1 : 1 - progress(at(end), 0, 0.3));
  const lit: CodeLit[] = [];
  code?.lit.forEach((lines, i) => {
    if (lines) lit.push({ at: beats[i].start, lines });
  });
  return (
    <Stage>
      {back?.({ at, time })}
      {code ? (
        <CodePane
          lines={code.lines}
          x={code.x ?? 24}
          y={code.y ?? 300}
          width={code.width ?? 976}
          fontSize={code.fontSize ?? 30}
          time={time}
          lit={lit}
          underlines={(code.underlines ?? []).map((u) => ({
            line: u.line,
            text: u.text,
            color: u.color,
            nth: u.nth,
            from: beats[u.b].start,
            to: u.end === undefined ? undefined : beats[u.end].start,
          }))}
          swaps={(code.swaps ?? []).map((s) => ({ line: s.line, to: s.to, at: beats[s.b].start }))}
        />
      ) : null}
      {arrows.map((a) => (
        <g
          key={`${a.from}-${a.to}`}
          opacity={show(a.b, a.end) > 0 ? 1 - progress(at(a.end ?? 99), 0, 0.3) : 0}
        >
          <Arrow spec={a} draw={progress(at(a.b), 0.1, 0.5)} />
        </g>
      ))}
      {nodes.map((n) => (
        <Appear
          key={n.id}
          x={n.x}
          y={n.y}
          amount={progress(at(n.b), 0, 0.4)}
          opacity={
            (n.end === undefined ? 1 : 1 - progress(at(n.end), 0, 0.3)) *
            (n.dim === undefined ? 1 : 1 - 0.65 * progress(at(n.dim), 0, 0.3))
          }
        >
          {n.label ? (
            <text y={-n.h / 2 - 16} textAnchor="middle" fontSize={26} fill={C.ink}>
              {n.label}
            </text>
          ) : null}
          <rect
            x={-n.w / 2}
            y={-n.h / 2}
            width={n.w}
            height={n.h}
            rx={16}
            fill={n.solid ? n.color : "white"}
            stroke={n.color}
            strokeWidth={4}
            strokeDasharray={n.dashed ? "10 8" : undefined}
          />
          {n.text.map((line, i) => (
            <text
              key={line}
              y={(i - (n.text.length - 1) / 2) * ((n.font ?? 28) * 1.3) + (n.font ?? 28) * 0.35}
              textAnchor="middle"
              fontFamily={n.mono ? MONO : undefined}
              fontSize={n.font ?? 28}
              fontWeight={600}
              fill={n.solid ? "white" : C.ink}
            >
              {line}
            </text>
          ))}
          <rect
            x={-n.w / 2 - 10}
            y={-n.h / 2 - 10}
            width={n.w + 20}
            height={n.h + 20}
            rx={22}
            fill="none"
            stroke={C.accent}
            strokeWidth={4}
            opacity={focusId === n.id ? 1 : 0}
          />
        </Appear>
      ))}
      {texts.map((t) => (
        <Appear key={`${t.x}-${t.y}-${t.text}`} x={t.x} y={t.y} amount={show(t.b, t.end)}>
          <text
            textAnchor={t.anchor ?? "middle"}
            fontSize={t.size ?? 30}
            fontWeight={t.bold === false ? 400 : 600}
            fontFamily={t.mono ? MONO : undefined}
            fill={t.color ?? C.ink}
          >
            {t.text}
          </text>
        </Appear>
      ))}
      {marks.map((m) => (
        <Appear key={`${m.x}-${m.y}`} x={m.x} y={m.y} amount={show(m.b, m.end)}>
          <Mark kind={m.kind} />
        </Appear>
      ))}
      {front?.({ at, time })}
    </Stage>
  );
}
