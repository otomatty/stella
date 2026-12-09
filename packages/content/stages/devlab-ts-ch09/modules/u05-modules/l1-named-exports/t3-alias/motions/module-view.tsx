// 公開する側のファイルと、使う側のファイルを同じ画面に並べる共通の部品。
import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  CODE_PANE,
  CodePane,
  codeLineHeight,
  codePaneHeight,
  fadeAt,
} from "../../../../../../../remotion/lib/code-pane";
import { FONT, GRAY, Text } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

export type Side = "left" | "right";
export type Mark = { side: Side; line: number; text: string; color: string; nth?: number };
export type Link = { from: number; to: number; color: string; dy?: number };
export type Step = {
  show?: Side[];
  lit?: { left?: number[]; right?: number[] };
  clear?: boolean;
  marks?: Mark[];
  links?: Link[];
  swaps?: { side: Side; line: number; to: string }[];
  out?: string[];
};
export type Frame = { file: string; path: string; role: string; lines: string[]; width: number };
export type ModuleSpec = { fontSize: number; left: Frame; right: Frame; steps: Step[] };

const TOP = 292;
const MARGIN = 40;
const SIDES = ["left", "right"] as const;

export function ModuleView({ beats, spec }: { beats: MotionProps["beats"]; spec: ModuleSpec }) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const { fontSize, left, right, steps } = spec;
  const start = (i: number) => beats[i]?.start ?? Number.POSITIVE_INFINITY;
  const frames: Record<Side, Frame & { x: number }> = {
    left: { ...left, x: MARGIN },
    right: { ...right, x: 1920 - MARGIN - right.width },
  };
  const appear = (side: Side) => {
    const index = steps.findIndex((s) => s.show?.includes(side));
    return index < 0 ? 0 : fadeAt(time, start(index), 0.5);
  };

  // 下線と矢印は、次の clear まで残す。
  const marks: (Mark & { from: number; to?: number })[] = [];
  const links: (Link & { at: number; until?: number })[] = [];
  steps.forEach((step, i) => {
    if (step.clear) {
      for (const m of marks) m.to ??= start(i);
      for (const l of links) l.until ??= start(i);
    }
    for (const m of step.marks ?? []) marks.push({ ...m, from: start(i) });
    for (const l of step.links ?? []) links.push({ ...l, at: start(i) });
  });

  // 明るくする行は、指定した文から次の指定まで。いちども指定していない側は、全行を明るいままにする。
  const lits = (side: Side) => {
    const result: { at: number; lines: number[] }[] = [];
    steps.forEach((step, i) => {
      const lines = step.lit?.[side];
      if (lines) result.push({ at: start(i), lines });
      else if (result.length > 0) result.push({ at: start(i), lines: [] });
    });
    return result;
  };

  const lineHeight = codeLineHeight(fontSize);
  const heights = [left, right].map((f) => codePaneHeight(f.lines.length, fontSize));
  const bottom = TOP + Math.max(...heights);
  const lineY = (line: number) => TOP + CODE_PANE.paddingY + line * lineHeight + lineHeight / 2;
  const latestOut = steps
    .map((s, i) => ({ out: s.out, at: start(i) }))
    .filter((s) => s.out && time >= s.at)
    .at(-1);
  const outLines = latestOut?.out ?? [];
  const outRows = outLines.map((text, row) => ({
    text,
    row,
    id: `${text}@${outLines.slice(0, row).filter((t) => t === text).length}`,
  }));
  const outY = bottom + 56;

  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      {SIDES.map((side) => {
        const f = frames[side];
        return (
          <g key={side} opacity={appear(side)}>
            <Text x={f.x} y={236} size={38} anchor="start">
              {f.file}
            </Text>
            <Text x={f.x} y={276} size={27} anchor="start" fill={GRAY} weight={500}>
              {f.path}
            </Text>
            <g transform={`translate(${f.x + f.width} 0)`}>
              <rect x={-190} y={196} width={190} height={46} rx={23} fill="#EDEAF7" />
              <text
                x={-95}
                y={228}
                textAnchor="middle"
                fontFamily={FONT}
                fontWeight={700}
                fontSize={26}
                fill="#5749DB"
              >
                {f.role}
              </text>
            </g>
            <CodePane
              lines={f.lines}
              x={f.x}
              y={TOP}
              width={f.width}
              time={time}
              fontSize={fontSize}
              lit={lits(side)}
              underlines={marks
                .filter((m) => m.side === side)
                .map(({ line, text, color, nth, from, to }) => ({
                  line,
                  text,
                  color,
                  nth,
                  from,
                  to,
                }))}
              swaps={steps.flatMap((s, i) =>
                (s.swaps ?? [])
                  .filter((w) => w.side === side)
                  .map((w) => ({ line: w.line, to: w.to, at: start(i) })),
              )}
            />
          </g>
        );
      })}
      {links.map((l) => {
        const x1 = frames.left.x + frames.left.width;
        const x2 = frames.right.x;
        const y1 = lineY(l.from) + (l.dy ?? 0);
        const y2 = lineY(l.to) + (l.dy ?? 0);
        const mid = (x1 + x2) / 2;
        const opacity =
          fadeAt(time, l.at, 0.5) * (l.until === undefined ? 1 : 1 - fadeAt(time, l.until, 0.3));
        return (
          <g
            key={`${l.from}-${l.to}-${l.color}-${l.at}`}
            opacity={opacity * appear("left") * appear("right")}
          >
            <path
              d={`M${x1 + 6} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2 - 22} ${y2}`}
              fill="none"
              stroke={l.color}
              strokeWidth={6}
              strokeLinecap="round"
            />
            <path
              d={`M${x2 - 4} ${y2} L${x2 - 26} ${y2 - 14} L${x2 - 26} ${y2 + 14} Z`}
              fill={l.color}
            />
          </g>
        );
      })}
      {latestOut && outLines.length > 0 && (
        <g opacity={fadeAt(time, latestOut.at, 0.5)}>
          <rect
            x={MARGIN}
            y={outY}
            width={1840}
            height={outLines.length * 46 + 44}
            rx={12}
            fill="#16161A"
          />
          <text
            x={MARGIN + 28}
            y={outY + 34}
            fontFamily={FONT}
            fontWeight={700}
            fontSize={24}
            fill="#A0A0AC"
          >
            出力
          </text>
          {outRows.map(({ id, text: line, row: i }) => (
            <text
              key={id}
              x={MARGIN + 140}
              y={outY + 36 + i * 46}
              fontFamily="'JetBrains Mono', 'Noto Sans JP'"
              fontSize={30}
              fill="#F4F4F6"
              style={{ whiteSpace: "pre" }}
            >
              {line}
            </text>
          ))}
        </g>
      )}
    </svg>
  );
}
