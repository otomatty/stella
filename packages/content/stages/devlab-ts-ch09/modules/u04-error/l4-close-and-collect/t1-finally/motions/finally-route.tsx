import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, GREEN, LINE, RED, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "function checkedCapacity(room: string): number {",
  "  try {",
  "    return readCapacity(room);",
  "  } finally {",
  '    bookingLog.push("受付終了");',
  "  }",
  "}",
];

function Box({
  x,
  y,
  w,
  text,
  color,
}: {
  x: number;
  y: number;
  w: number;
  text: string;
  color: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={90} rx={18} fill="#fff" stroke={color} strokeWidth={5} />
      <Text x={x + w / 2} y={y + 60} size={36} fill={color}>
        {text}
      </Text>
    </g>
  );
}

export default function FinallyRoute({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (index: number) => fadeAt(time, beats[index].start, 0.5);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={48}
        y={300}
        width={976}
        time={time}
        lines={lines}
        fontSize={28}
        lit={[
          { at: beats[0].start, lines: [1, 2] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [2] },
        ]}
        underlines={[{ line: 3, text: "finally", color: VIOLET, from: beats[2].start }]}
      />
      <g opacity={enter(0)}>
        <Box x={1300} y={230} w={300} text="try" color={BLUE} />
        <path d="M1380 322l-110 70m-6-24 6 24 22-12" fill="none" stroke={GREEN} strokeWidth={6} />
        <Box x={1070} y={400} w={320} text="A1 で 6 を返す" color={GREEN} />
      </g>
      <g opacity={enter(1)}>
        <path d="M1520 322l110 70m-22-12 22 12 0-26" fill="none" stroke={RED} strokeWidth={6} />
        <Box x={1510} y={400} w={320} text="Z9 で例外" color={RED} />
      </g>
      <g opacity={enter(2)}>
        <path
          d="M1230 492v58m-15-18 15 18 15-18M1670 492v58m-15-18 15 18 15-18"
          fill="none"
          stroke={LINE}
          strokeWidth={6}
        />
        <Box x={1070} y={560} w={760} text="finally" color={VIOLET} />
      </g>
      <Text x={1450} y={700} size={34} fill={VIOLET} opacity={enter(3)}>
        受付終了を記録
      </Text>
      <g opacity={enter(4)}>
        <path
          d="M1230 660v58m-15-18 15 18 15-18M1670 660v58m-15-18 15 18 15-18"
          fill="none"
          stroke={LINE}
          strokeWidth={6}
        />
        <Box x={1070} y={730} w={320} text="6 を返す" color={GREEN} />
        <Box x={1510} y={730} w={320} text="同じ例外が外へ" color={RED} />
      </g>
    </svg>
  );
}
