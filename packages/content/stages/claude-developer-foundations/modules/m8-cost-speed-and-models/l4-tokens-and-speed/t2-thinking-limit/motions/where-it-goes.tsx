// 文と動きの対応 (左に応答の JSON、右に出力のトークンの枠)
// 0 「応答の content には、thinking ブロックが先に入ります。」2 行目を明るくし thinking に青の下線。青い帯 thinking が枠の外に出る。
// 1 「そのあとに、答えの text ブロックが続きます。」3 行目を明るくし text に紫の下線。紫の帯 text が青の帯の右に続く。
// 2 「考えた分のトークンも、出力に数えられます。」両方の帯の上に括りと「出力のトークン」の札。
// 3 「出力の上限は、max_tokens です。」黒い枠 max_tokens が帯を囲み、ピンクの枠で示す。
// 4 「考える分が増えると、答えに回る分が足りなくなります。」青い帯が伸び、紫の帯が枠の端で切れてピンクの切れ目が付く。
// 5 「考えた内容が空でも、考えた分は同じように数えられます。」2 行目の thinking の空の値を明るくする。
// 6 (term。部品の beats には入らない)
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, progress, Stage, useBeats, useSeconds } from "./lib/kit";
import { Tray, TRAY } from "./lib/tray";

const LINES = [
  "{",
  '  "content": [',
  '    { "type": "thinking", "thinking": "" },',
  '    { "type": "text", "text": "再配達は、…" }',
  "  ]",
  "}",
];

export default function WhereItGoes({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const grow = progress(at(4), 0.1, 0.7);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={300}
        width={976}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [2, 3] },
          { at: beats[3].start, lines: [] },
          { at: beats[5].start, lines: [2] },
        ]}
        underlines={[
          {
            line: 2,
            text: "thinking",
            nth: 0,
            color: colors.think,
            from: beats[0].start,
            to: beats[1].start,
          },
          {
            line: 3,
            text: "text",
            nth: 0,
            color: colors.answer,
            from: beats[1].start,
            to: beats[2].start,
          },
        ]}
      />
      <Tray
        limit={500}
        think={150 + 170 * grow}
        text={250}
        amount={progress(at(0), 0.1, 0.4)}
        textAmount={progress(at(1), 0.1, 0.4)}
        limitAmount={progress(at(3), 0, 0.4)}
        focusLimit={progress(at(3), 0.3, 0.3) * (1 - progress(at(4), 0, 0.3))}
        cut={progress(at(4), 0.8, 0.3)}
      />
      <g opacity={progress(at(2), 0, 0.4) * (1 - progress(at(4), 0, 0.3))}>
        <path
          d={`M ${TRAY.x} ${TRAY.y + TRAY.h + 20} V ${TRAY.y + TRAY.h + 44} H ${TRAY.x + 400} V ${TRAY.y + TRAY.h + 20}`}
          fill="none"
          stroke={colors.ink}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <Chip
        x={TRAY.x + 200}
        y={TRAY.y + TRAY.h + 130}
        lines={["出力のトークン"]}
        fill="white"
        color={colors.ink}
        stroke={colors.gray}
        font={30}
        amount={progress(at(2), 0.2, 0.4)}
        opacity={1 - progress(at(4), 0, 0.3)}
      />
      <Chip
        x={TRAY.x + 280}
        y={TRAY.y + TRAY.h + 150}
        lines={["答えが足りない"]}
        fill="white"
        color={colors.ink}
        stroke={colors.accent}
        font={30}
        amount={progress(at(4), 0.8, 0.4)}
      />
    </Stage>
  );
}
