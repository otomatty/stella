import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { GREEN, LINE, RED, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "type Slip =",
  "  | { ok: true; value: number }",
  "  | { ok: false; error: unknown };",
  "function tryRead(read: () => number): Slip {",
  "  try {",
  "    return { ok: true, value: read() };",
  "  } catch (failure) {",
  "    return { ok: false, error: failure };",
  "  }",
  "}",
];

const rows = [
  {
    y: 290,
    call: 'tryRead(() => readCapacity("A1"))',
    slip: "{ ok: true, value: 6 }",
    color: GREEN,
    beat: 0,
  },
  {
    y: 540,
    call: 'tryRead(() => readCapacity("Z9"))',
    slip: "{ ok: false, error }",
    color: RED,
    beat: 1,
  },
];

export default function OutcomeSlips({ beats }: MotionProps) {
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
          { at: beats[0].start, lines: [5] },
          { at: beats[1].start, lines: [7] },
          { at: beats[2].start, lines: [1, 2] },
          { at: beats[3].start, lines: [5, 7] },
        ]}
        underlines={[
          { line: 1, text: "ok: true", color: GREEN, from: beats[2].start },
          { line: 2, text: "ok: false", color: RED, from: beats[2].start },
        ]}
      />
      {rows.map((row) => (
        <g key={row.call} opacity={enter(row.beat)}>
          <rect
            x={1070}
            y={row.y}
            width={790}
            height={90}
            rx={18}
            fill="#fff"
            stroke={LINE}
            strokeWidth={4}
          />
          <Text x={1465} y={row.y + 60} size={32}>
            {row.call}
          </Text>
          <path
            d={`M1465 ${row.y + 96}v44m-15-18 15 18 15-18`}
            fill="none"
            stroke={row.color}
            strokeWidth={6}
          />
          <rect
            x={1170}
            y={row.y + 150}
            width={590}
            height={90}
            rx={18}
            fill="#fff"
            stroke={row.color}
            strokeWidth={5}
          />
          <Text x={1465} y={row.y + 212} size={36} fill={row.color}>
            {row.slip}
          </Text>
        </g>
      ))}
      <Text x={1465} y={900} size={36} fill={VIOLET} opacity={enter(3)}>
        ok で、定員 0 と失敗を分けられる
      </Text>
    </svg>
  );
}
