// 文と動きの対応 (左にコマンドと出力の行、右に読み方の 2 つ)
// 0 「stream-json では、1 行が 1 件の JSON です。」出力の 3 行を明るくし、コマンドを薄くする。
// 1 「結果の行は、type が result の行です。」result の行を明るくし result に青い下線。
// 2 「結果のあとにも、通知の行が届くことがあります。」最後の行を明るくし task_notification に琥珀の下線。
// 3 「最後の行を結果として読むと、通知を結果と取り違えます。」右に「最後の行を読む」の札と ✕。
// 4 「type が result の行を探し、その subtype を読みます。」result の行を明るくし、右に「type が result の行を探す」の札と ○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, Cross, Ring, colors } from "./lib/parts";
import { progress, Stage, useBeats, useTime } from "./lib/shared";

export const lines = [
  'claude -p "在庫レポートを要約してください" \\',
  "  --output-format stream-json --verbose \\",
  "  --include-partial-messages",
  "…",
  '{"type":"result","subtype":"success",…}',
  '{"type":"system","subtype":"task_notification",…}',
];

export default function Stream({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={330}
        width={976}
        fontSize={32}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3, 4, 5] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [5] },
          { at: beats[4].start, lines: [4] },
        ]}
        underlines={[
          { line: 4, text: "result", color: colors.blue, from: beats[1].start },
          { line: 5, text: "task_notification", color: colors.amber, from: beats[2].start },
        ]}
      />
      <Cross x={1085} y={460} amount={progress(at(3), 0.3, 0.3)} />
      <Chip
        left
        x={1140}
        y={460}
        text="最後の行を読む"
        color={colors.amber}
        font={38}
        amount={progress(at(3), 0, 0.4)}
      />
      <Ring x={1085} y={640} amount={progress(at(4), 0.4, 0.3)} size={28} />
      <Chip
        left
        x={1140}
        y={640}
        text="type が result の行を探す"
        color={colors.blue}
        font={38}
        amount={progress(at(4), 0, 0.4)}
      />
    </Stage>
  );
}
