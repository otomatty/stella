import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, LINE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "for (const result of slips) {",
  "  console.log(result.value);",
  "",
  "",
  "",
  "",
  "",
  "",
  "}",
];

export default function ReadOutcome({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (index: number) => fadeAt(time, beats[index].start, 0.5);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={48}
        y={250}
        width={976}
        time={time}
        lines={lines}
        fontSize={26}
        lit={[1, 1, 1, 2, 4, 1].map((line, index) => ({ at: beats[index].start, lines: [line] }))}
        swaps={[
          { line: 1, to: '  if (result.status === "fulfilled") {', at: beats[2].start },
          { line: 2, to: "    counts.push(result.value);", at: beats[3].start },
          { line: 3, to: "  } else {", at: beats[4].start },
          { line: 4, to: "    const reason: unknown = result.reason;", at: beats[4].start },
          { line: 5, to: "    reasons.push(reason instanceof Error", at: beats[4].start },
          { line: 6, to: '      ? reason.message : "不明な失敗");', at: beats[4].start },
          { line: 7, to: "  }", at: beats[4].start },
        ]}
        underlines={[
          { line: 2, text: "result.value", color: BLUE, from: beats[3].start },
          { line: 4, text: "result.reason", color: VIOLET, from: beats[4].start },
        ]}
      />
      <g opacity={enter(1) * (1 - enter(2))}>
        <rect
          x={1090}
          y={250}
          width={774}
          height={145}
          rx={16}
          fill="#f8f4ff"
          stroke={VIOLET}
          strokeWidth={4}
        />
        <Text x={1130} y={308} size={34} anchor="start" fill={VIOLET}>
          TS2339
        </Text>
        <Text x={1130} y={361} size={32} anchor="start">
          失敗の結果には value がありません
        </Text>
      </g>
      <g opacity={enter(2)}>
        <rect
          x={1090}
          y={250}
          width={372}
          height={240}
          rx={16}
          fill="#fff"
          stroke={BLUE}
          strokeWidth={4}
        />
        <rect
          x={1492}
          y={250}
          width={372}
          height={240}
          rx={16}
          fill="#fff"
          stroke={VIOLET}
          strokeWidth={4}
        />
        <Text x={1276} y={320} size={33} fill={BLUE}>
          fulfilled
        </Text>
        <Text x={1678} y={320} size={33} fill={VIOLET}>
          rejected
        </Text>
        <path d="M1125 352H1427M1527 352H1829" stroke={LINE} strokeWidth={3} />
        <Text x={1276} y={420} size={32} opacity={enter(3)}>
          value は 3 冊
        </Text>
        <Text x={1678} y={420} size={32} opacity={enter(4)}>
          reason は貸出中
        </Text>
      </g>
    </svg>
  );
}
