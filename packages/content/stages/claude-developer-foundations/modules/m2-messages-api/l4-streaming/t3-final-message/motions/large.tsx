// 文と動きの対応 (左にコード、右に図)
// 0 「max_tokens が大きいリクエストは、ストリーミングが求められます。」2 行目を明るくし max_tokens に紫の下線。右に「max_tokens 大」の札。
// 1 「ストリーミングなしでは、通信が時間切れになるためです。」ストリーミングなしの札から、✕ と「時間切れ」の札。
// 2 「finalMessage なら、イベントを扱わずに、これを満たせます。」5 行目を明るくし、ストリーミングありの札から ○ と「応答」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  Chip,
  colors,
  Cross,
  MONO,
  progress,
  Ring,
  Stage,
  useBeats,
  useTime,
} from "./lib/kit";

const CODE = [
  "const stream = client.messages.stream({",
  "  max_tokens: 128000,",
  "  messages,",
  "});",
  "const message = await stream.finalMessage();",
];

export default function Large({ beats }: MotionProps) {
  const at = useBeats(beats, [4.6, 4.0, 4.6]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={CODE}
        x={24}
        y={330}
        width={1010}
        fontSize={31}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[2].start, lines: [4] },
        ]}
        underlines={[
          { line: 1, text: "max_tokens", color: colors.assistant, from: beats[0].start },
        ]}
      />
      <Chip
        x={1480}
        y={200}
        text="max_tokens 大"
        color={colors.assistant}
        mono
        font={36}
        amount={progress(at(0), 0.4, 0.4)}
      />
      <Appear x={1090} y={330} amount={progress(at(1), 0, 0.4)}>
        <rect width={400} height={100} rx={18} fill={colors.gray} />
        <text x={200} y={64} textAnchor="middle" fontSize={34} fontWeight={700} fill={colors.ink}>
          ストリーミングなし
        </text>
      </Appear>
      <Arrow
        from={{ x: 1510, y: 380 }}
        to={{ x: 1700, y: 380 }}
        color={colors.ink}
        draw={progress(at(1), 0.3, 0.5)}
      />
      <Cross x={1760} y={380} amount={progress(at(1), 0.8, 0.3)} size={26} />
      <Chip
        x={1700}
        y={470}
        text="時間切れ"
        color={colors.error}
        solid
        amount={progress(at(1), 0.9, 0.4)}
      />
      <Appear x={1090} y={620} amount={progress(at(2), 0, 0.4)}>
        <rect width={400} height={100} rx={18} fill={colors.gray} />
        <text
          x={200}
          y={64}
          textAnchor="middle"
          fontSize={32}
          fontWeight={700}
          fontFamily={MONO}
          fill={colors.assistant}
        >
          finalMessage
        </text>
      </Appear>
      <Arrow
        from={{ x: 1510, y: 670 }}
        to={{ x: 1700, y: 670 }}
        color={colors.ink}
        draw={progress(at(2), 0.3, 0.5)}
      />
      <Ring x={1760} y={670} amount={progress(at(2), 0.8, 0.3)} r={26} />
      <Chip
        x={1700}
        y={760}
        text="応答"
        color={colors.user}
        solid
        amount={progress(at(2), 0.9, 0.4)}
      />
    </Stage>
  );
}
