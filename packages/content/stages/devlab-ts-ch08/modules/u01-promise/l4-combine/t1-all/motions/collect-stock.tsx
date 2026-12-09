import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, LINE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "const started = Date.now();",
  "const slips = [stockAt(1), stockAt(2), stockAt(3)];",
  "const stocks = Promise.all(slips);",
  "stocks.then((counts) => {",
  "  console.log(counts, Date.now() - started);",
  "});",
];

const replies = [
  { branch: 1, count: 3, seconds: "0.3", beat: 4 },
  { branch: 2, count: 2, seconds: "0.1", beat: 2 },
  { branch: 3, count: 5, seconds: "0.2", beat: 3 },
];

export default function CollectStock({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (index: number) => fadeAt(time, beats[index].start, 0.5);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={48}
        y={260}
        width={976}
        time={time}
        lines={lines}
        fontSize={26}
        lit={[1, 2, 2, 2, 2, 4].map((line, index) => ({ at: beats[index].start, lines: [line] }))}
        underlines={[
          { line: 2, text: "Promise.all", color: VIOLET, from: beats[1].start, to: beats[5].start },
          { line: 4, text: "counts", color: BLUE, from: beats[5].start },
        ]}
      />
      <Text x={1100} y={250} size={36} anchor="start">
        依頼した順
      </Text>
      {replies.map(({ branch, count, seconds, beat }, index) => {
        const x = 1100 + index * 260;
        const color = branch === 2 ? VIOLET : BLUE;
        return (
          <g key={branch}>
            <rect
              x={x}
              y={300}
              width={228}
              height={220}
              rx={16}
              fill="#fff"
              stroke={LINE}
              strokeWidth={4}
            />
            <Text x={x + 114} y={365} size={34} fill={color}>
              分館 {branch}
            </Text>
            <g opacity={enter(beat)}>
              <Text x={x + 114} y={429} size={42} fill={color}>
                {count} 冊
              </Text>
              <Text x={x + 114} y={482} size={28}>
                約 {seconds} 秒
              </Text>
            </g>
          </g>
        );
      })}
      <g opacity={enter(5)}>
        <rect
          x={1100}
          y={595}
          width={748}
          height={136}
          rx={16}
          fill="#f5f8ff"
          stroke={BLUE}
          strokeWidth={4}
        />
        <Text x={1474} y={677} size={46} fill={BLUE}>
          [3, 2, 5]
        </Text>
      </g>
    </svg>
  );
}
