import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, GREEN, LINE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "function acceptMinutes(minutes: unknown): number {",
  '  if (typeof minutes !== "number") {',
  '    throw new TypeError("分数は数で指定します");',
  "  }",
  "  if (minutes < 30 || minutes > 120) {",
  '    throw new RangeError("30〜120分で指定します");',
  "  }",
  "  return minutes;",
  "}",
];

const rows = [
  { y: 300, input: "文字の 60", result: "TypeError", color: BLUE },
  { y: 480, input: "数の 150", result: "RangeError", color: VIOLET },
  { y: 660, input: "数の 60", result: "60 を返す", color: GREEN },
];

export default function PickError({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (index: number) => fadeAt(time, beats[index].start, 0.5);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={48}
        y={230}
        width={976}
        time={time}
        lines={lines}
        fontSize={26}
        lit={[
          { at: beats[0].start, lines: [1, 2] },
          { at: beats[1].start, lines: [4, 5] },
          { at: beats[2].start, lines: [7] },
          { at: beats[3].start, lines: [2, 5] },
        ]}
        underlines={[
          { line: 2, text: "TypeError", color: BLUE, from: beats[0].start },
          { line: 5, text: "RangeError", color: VIOLET, from: beats[1].start },
        ]}
      />
      <Text x={1240} y={250} size={34} fill="#5C5C66">
        渡す値
      </Text>
      <Text x={1640} y={250} size={34} fill="#5C5C66">
        結果
      </Text>
      {rows.map((row, i) => (
        <g key={row.input} opacity={enter(i)}>
          <rect
            x={1090}
            y={row.y}
            width={300}
            height={110}
            rx={18}
            fill="#fff"
            stroke={LINE}
            strokeWidth={4}
          />
          <Text x={1240} y={row.y + 70} size={40}>
            {row.input}
          </Text>
          <path
            d={`M1400 ${row.y + 55}h82m-22-17 22 17-22 17`}
            fill="none"
            stroke={row.color}
            strokeWidth={6}
          />
          <rect
            x={1500}
            y={row.y}
            width={340}
            height={110}
            rx={18}
            fill="#fff"
            stroke={row.color}
            strokeWidth={5}
          />
          <Text x={1670} y={row.y + 70} size={40} fill={row.color}>
            {row.result}
          </Text>
        </g>
      ))}
      <Text x={1465} y={885} size={38} fill={VIOLET} opacity={enter(3)}>
        種類を選ぶと、止めた理由が伝わる
      </Text>
    </svg>
  );
}
