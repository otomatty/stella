// 文と動きの対応 (左に繰り返しのコード、右に messages の積み上がり)
// 0 「続きの応答も、また pause_turn で返ることがあります。」コードの 3 行目を明るくし、右に 2 回目の応答の札 (pause_turn)。
// 1 「そのたびに stop_reason を確かめ、別の値が来るまで続けます。」コードの 3〜4 行目を明るくし、stop_reason に青の下線。
// 2 「返ってきた応答は、順に messages へ残します。」コードの 5〜7 行目を明るくし、右に assistant の札が 2 枚並ぶ。
// 3 「1 回でも抜くと、途中の結果が消え、400 エラーになることがあります。」1 枚目に点線の抜けと赤い✕、「400」の札。
// 4 「続ける回数にも、上限を決めておきます。」コードの 1 行目を明るくし、max_requests に紫の下線、右に「回数の上限」の札。
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { MsgCard } from "./lib/cards";
import { colors, Cross, MONO, Pill, PANE } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const code = [
  "for _ in range(max_requests):",
  "    response = send(messages, tools)",
  '    if response.stop_reason != "pause_turn":',
  "        break",
  "    messages.append(",
  '        {"role": "assistant",',
  '         "content": response.content})',
];

export default function Again({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 4.4, 3.4, 4.4, 3.4]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={code}
        {...PANE}
        fontSize={28}
        y={280}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [2, 3] },
          { at: beats[2].start, lines: [4, 5, 6] },
          { at: beats[4].start, lines: [0] },
        ]}
        underlines={[
          { line: 2, text: "stop_reason", color: colors.user, from: beats[1].start },
          { line: 0, text: "max_requests", color: colors.assistant, from: beats[4].start },
        ]}
      />
      <text
        x={1470}
        y={290}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={34}
        fill={colors.ink}
        opacity={progress(at(2), 0, 0.4)}
      >
        messages
      </text>
      <MsgCard
        x={1100}
        y={320}
        who="user"
        text="質問"
        width={720}
        amount={progress(at(2), 0.1, 0.4)}
      />
      <MsgCard
        x={1100}
        y={440}
        who="assistant"
        text="1 回目の応答"
        width={720}
        amount={progress(at(2), 0.6, 0.4)}
      />
      <MsgCard
        x={1100}
        y={560}
        who="assistant"
        text="2 回目の応答"
        width={720}
        amount={progress(at(0), 0.3, 0.5)}
      />
      <Pill
        x={1620}
        y={750}
        text="pause_turn"
        color={colors.accent}
        font={30}
        mono
        amount={progress(at(0), 0.8, 0.4)}
      />
      <Appear x={1100} y={440} amount={progress(at(3), 0, 0.3)}>
        <rect width={720} height={88} rx={16} fill="white" stroke={colors.error} strokeWidth={6} />
        <text x={360} y={56} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.error}>
          1 回目が無い
        </text>
      </Appear>
      <Cross x={1790} y={484} size={16} amount={progress(at(3), 0.4, 0.4)} />
      <Pill
        x={1330}
        y={750}
        text="400 エラー"
        color={colors.error}
        font={30}
        amount={progress(at(3), 0.8, 0.4)}
      />
      <Pill
        x={1540}
        y={870}
        text="回数の上限"
        color={colors.assistant}
        solid
        font={30}
        amount={progress(at(4), 0.4, 0.4)}
      />
    </Stage>
  );
}
