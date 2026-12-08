// 文と動きの対応 (左にコード、右に Claude と呼び出しの札)
// 0 「入力の取り違えは、ツールの説明でも減らせます。」description の行を明るくする。
// 1 「description に、注文番号の例を書きます。」3 行目にピンクの下線 (A-1042)。札に例の行。
// 2 「番号がなければ、利用者に尋ねる、とも書きます。」4 行目。札に尋ねる行。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, colors, Slip } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "{",
  '  name: "get_order_status",',
  "  description: [",
  '    "注文番号 (例 A-1042) で状況を調べます。",',
  '    "番号がなければ、利用者に尋ねます。",',
  '  ].join(""),',
  "  input_schema: { /* 省略 */ },",
  "}",
];

export default function Desc({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.4, 3.6]);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={290}
        width={1000}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2, 3, 4, 5] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [4] },
        ]}
        underlines={[{ line: 3, text: "A-1042", color: colors.accent, from: beats[1].start }]}
      />
      <Chip
        x={1330}
        y={700}
        text="Claude"
        color={colors.claude}
        solid
        font={36}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Slip
        x={1560}
        y={200}
        width={620}
        title="ツールの説明を読む"
        titleColor={colors.claude}
        rows={[
          { text: "例  A-1042", color: colors.accent, opacity: progress(at(1), 0.3, 0.4) },
          { text: "番号がなければ尋ねる", opacity: progress(at(2), 0.3, 0.4) },
        ]}
        fontSize={30}
        border={colors.claude}
        amount={progress(at(0), 0.4, 0.4)}
      />
      <Arrow
        from={{ x: 1400, y: 640 }}
        to={{ x: 1460, y: 420 }}
        color={colors.claude}
        draw={progress(at(0), 0.8, 0.5)}
      />
    </Stage>
  );
}
