// 文と動きの対応 (左に依頼の文を書き換える枠、右に部品の札)
// 0 「まず、対象のファイルを書きます。」1 行目を delivery.md の行に書き換え、青い下線。右に青い「対象」の札。
// 1 「次に、変えたい値を書きます。」2 行目に値を書く。右に青い「値」の札。
// 2 「そして、行う操作を、動詞で書きます。」3 行目に動詞を書く。紫の下線と紫の「操作」の札。
// 3 「編集後に、変更箇所を知らせるよう足します。」4 行目を書く。
// 4 「これで、手順書の受付時刻が、実際に書き換わります。」全行を明るくし、結果の札に緑の丸。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Box,
  CodePane,
  colors,
  Pill,
  progress,
  Ring,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

export default function Fix({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={["配送手順書の修正案を出せますか。", "", "", ""]}
        x={40}
        y={310}
        width={976}
        fontSize={40}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [0, 1, 2, 3] },
        ]}
        underlines={[
          { line: 0, text: "delivery.md", color: colors.blue, from: beats[0].start },
          { line: 1, text: "16 時", color: colors.blue, from: beats[1].start },
          { line: 2, text: "変更してください", color: colors.violet, from: beats[2].start },
        ]}
        swaps={[
          { line: 0, to: "delivery.md の受付時刻を", at: beats[0].start },
          { line: 1, to: "16 時に", at: beats[1].start },
          { line: 2, to: "変更してください。", at: beats[2].start },
          { line: 3, to: "編集後に変更箇所を知らせてください。", at: beats[3].start },
        ]}
      />
      <Pill
        x={1450}
        y={250}
        text="対象  delivery.md"
        fill={colors.blue}
        font={36}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Pill
        x={1450}
        y={370}
        text="値  16 時"
        fill={colors.blue}
        font={36}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Pill
        x={1450}
        y={490}
        text="操作  変更"
        fill={colors.violet}
        font={36}
        amount={progress(at(2), 0.2, 0.4)}
      />
      <Box
        x={1110}
        y={620}
        w={700}
        h={130}
        lines={["delivery.md  16 時に変更"]}
        font={38}
        amount={progress(at(4), 0, 0.4)}
      />
      <Ring x={1760} y={685} amount={progress(at(4), 0.4, 0.3)} r={26} />
    </Stage>
  );
}
