// 文と動きの対応 (左にコード、右に 2 つの呼び出しの図。T は紫、渡す値は青、返る値はピンクの枠)
// 0 「書名を渡すと、T は string になります。」4 行目を明るくする。上の行に、紫の「T = string」と青の札「月の本」「星」が出る。
// 1 「本の一覧を渡すと、T は number の配列になります。」5 行目を明るくする。下の行に、紫の「T = number[]」と青の札「[1, 2]」「[3]」が出る。
// 2 「どちらも length を持つので、制約を満たします。」1 行目を明るくし、extends { length: number } に紫の下線。2 つの紫の札に枠が付く。
// 3 「書名の方は、長い月の本が返ります。」4 行目を明るくする。上の行に矢印が伸び、返る札「月の本」がピンクの枠で出る。
// 4 「一覧の方は、1 と 2 の一覧が返ります。」5 行目を明るくする。下の行に矢印が伸び、返る札「[1, 2]」がピンクの枠で出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,1000,~245]、1 行 36px)
// 0: 紫の札 [1056,200,260,64]、青の札 [1056,290,240,96]・[1336,290,150,96]。
// 1: 紫の札 [1056,520,340,64]、青の札 [1056,610,240,96]・[1336,610,150,96]。
// 3: 矢印 [1510,338,110,10]、返る札 [1640,290,236,96]。
// 4: 矢印 [1510,658,110,10]、返る札 [1640,610,236,96]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Canvas, ink, pink, ValueCard, useMotionTime, violet } from "./length-parts";

const lines = [
  "function pickLonger<T extends { length: number }>(a: T, b: T): T {",
  "  return a.length >= b.length ? a : b;",
  "}",
  'console.log(pickLonger("月の本", "星")); // => 月の本',
  "console.log(pickLonger([1, 2], [3])); // => [ 1, 2 ]",
];

function Chip({
  x,
  y,
  width,
  label,
  opacity,
  frame,
}: {
  x: number;
  y: number;
  width: number;
  label: string;
  opacity: number;
  frame: number;
}) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={width} height={64} rx={16} fill={violet} />
      <text
        x={x + width / 2}
        y={y + 32}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="'JetBrains Mono', 'Noto Sans JP'"
        fontWeight={700}
        fontSize={34}
        fill="#fff"
        style={{ fontVariantLigatures: "none" }}
      >
        {label}
      </text>
      <rect
        x={x - 8}
        y={y - 8}
        width={width + 16}
        height={80}
        rx={22}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={frame}
      />
    </g>
  );
}

function Arrow({ x1, x2, y, draw }: { x1: number; x2: number; y: number; draw: number }) {
  const end = x1 + (x2 - x1) * draw;
  return (
    <g
      opacity={Math.min(1, draw * 3)}
      stroke={ink}
      strokeWidth={8}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d={`M${x1} ${y} H${end}`} />
      <path d={`M${end - 22} ${y - 18} L${end} ${y} L${end - 22} ${y + 18}`} />
    </g>
  );
}

export default function PickCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.4, 2.8, 3.0, 2.6, 2.6]);
  const top = progress(0, 0.3, 0.8);
  const bottom = progress(1, 0.3, 0.8);
  const frames = progress(2, 0.6, 1.1);
  const arrow1 = progress(3, 0.1, 0.8);
  const result1 = progress(3, 0.6, 1.1);
  const arrow2 = progress(4, 0.1, 0.8);
  const result2 = progress(4, 0.6, 1.1);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={300}
        width={1000}
        fontSize={24}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [0] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [4] },
        ]}
        underlines={[
          {
            line: 0,
            text: "extends { length: number }",
            color: violet,
            from: beats[2].start + 0.3,
            to: beats[3].start,
          },
        ]}
      />
      <Chip x={1056} y={200} width={260} label="T = string" opacity={top} frame={frames} />
      <ValueCard x={1056} y={290} width={240} label="月の本" family="Noto Sans JP" opacity={top} />
      <ValueCard x={1336} y={290} width={150} label="星" family="Noto Sans JP" opacity={top} />
      <Arrow x1={1510} x2={1620} y={338} draw={arrow1} />
      <ValueCard
        x={1640}
        y={290}
        width={236}
        label="月の本"
        family="Noto Sans JP"
        opacity={result1}
        frame={result1}
      />
      <Chip x={1056} y={520} width={340} label="T = number[]" opacity={bottom} frame={frames} />
      <ValueCard x={1056} y={610} width={240} label="[1, 2]" opacity={bottom} />
      <ValueCard x={1336} y={610} width={150} label="[3]" opacity={bottom} />
      <Arrow x1={1510} x2={1620} y={658} draw={arrow2} />
      <ValueCard x={1640} y={610} width={236} label="[1, 2]" opacity={result2} frame={result2} />
    </Canvas>
  );
}
