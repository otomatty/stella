import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, LINE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  'const stock = Promise.reject("貸出中です");',
  "stock.catch((reason: unknown) =>",
  "  reason instanceof Error",
  "    ? reason.message",
  '    : "不明な失敗",',
  ").then((text) => console.log(text));",
];

export default function ReadReason({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (index: number) => fadeAt(time, beats[index].start, 0.45);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={48}
        y={260}
        width={976}
        time={time}
        lines={lines}
        fontSize={26}
        lit={lines.map((_, index) => ({ at: beats[index].start, lines: [index] }))}
        underlines={[
          {
            line: 2,
            text: "instanceof Error",
            color: VIOLET,
            from: beats[2].start,
            to: beats[4].start,
          },
          { line: 4, text: '"不明な失敗"', color: VIOLET, from: beats[4].start },
        ]}
      />
      <rect
        x={1080}
        y={260}
        width={780}
        height={420}
        rx={20}
        fill="#fff"
        stroke={LINE}
        strokeWidth={3}
      />
      <Text x={1130} y={335} size={37} anchor="start" fill={BLUE}>
        理由は文字列
      </Text>
      <Text x={1130} y={405} size={36} anchor="start">
        貸出中です
      </Text>
      <Text
        x={1130}
        y={520}
        size={38}
        anchor="start"
        fill={VIOLET}
        opacity={enter(2) * (1 - enter(4))}
      >
        Error かを確かめる
      </Text>
      <Text x={1130} y={520} size={38} anchor="start" fill={VIOLET} opacity={enter(4)}>
        文字列の場合に使う文を返す
      </Text>
      <Text x={1130} y={600} size={38} anchor="start" opacity={enter(5)}>
        出力 不明な失敗
      </Text>
    </svg>
  );
}
