// 未集計の返事が届いたら、成功の札を失敗の札に替え、catch に進む。
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, LINE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  'Promise.resolve("未集計").then((text) => {',
  "  const copies = Number(text);",
  "  if (Number.isNaN(copies)) {",
  '    throw new Error("冊数ではありません");',
  "  }",
  "  return copies;",
  "}).then((copies) => console.log(copies))",
  "  .catch((error) => console.log(error.message));",
];

export default function ThrowStock({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (i: number) => fadeAt(time, beats[i].start, 0.5);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" aria-hidden="true">
      <CodePane
        x={48}
        y={233}
        width={976}
        time={time}
        lines={lines}
        lit={[0, 1, 3, 6, 7].map((line, i) => ({ at: beats[i].start, lines: [line] }))}
        underlines={[
          { line: 1, text: "Number(text)", color: BLUE, from: beats[1].start, to: beats[2].start },
          { line: 3, text: "throw", color: VIOLET, from: beats[2].start, to: beats[3].start },
          { line: 7, text: "catch", color: VIOLET, from: beats[4].start },
        ]}
      />
      <rect
        x={1150}
        y={240}
        width={650}
        height={160}
        rx={20}
        fill="#f5f8ff"
        stroke={BLUE}
        strokeWidth={4}
        opacity={1 - enter(2)}
      />
      <Text x={1475} y={301} size={40} fill={BLUE} opacity={1 - enter(2)}>
        分館の返事　未集計
      </Text>
      <Text x={1475} y={360} size={35} opacity={enter(1) * (1 - enter(2))}>
        Number で数に変換
      </Text>
      <g opacity={enter(2)}>
        <rect
          x={1150}
          y={240}
          width={650}
          height={160}
          rx={20}
          fill="#faf6ff"
          stroke={VIOLET}
          strokeWidth={4}
        />
        <Text x={1475} y={301} size={40} fill={VIOLET}>
          次の Promise は失敗
        </Text>
        <Text x={1475} y={360} size={36}>
          冊数ではありません
        </Text>
      </g>
      <g opacity={enter(3)}>
        <rect
          x={1150}
          y={455}
          width={650}
          height={86}
          rx={16}
          fill="#f7f7fa"
          stroke={LINE}
          strokeWidth={3}
          strokeDasharray="8 8"
        />
        <Text x={1475} y={511} size={36}>
          成功の then は通らない
        </Text>
      </g>
      <g opacity={enter(4)}>
        <path d="M1475 551v48m-13-15 13 15 13-15" fill="none" stroke={VIOLET} strokeWidth={5} />
        <Text x={1475} y={655} size={38} fill={VIOLET}>
          catch が失敗の理由を表示
        </Text>
      </g>
    </svg>
  );
}
