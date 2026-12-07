// 文と動きの対応 (左にコード、右に図)。用語「指示」の文は共通処理が重ねるので beats に入らない。
// 0 「コードでは、指示を system に書きます。」2〜3 行目を明るくし system に紫の下線。右に「Claude に伝わること」の枠。
// 1 「いまの指示は、使わない記号を一つだけ示しています。」3 行目。紫の札「「…」は使わない」。
// 2 「これでは、なぜ避けたいのかが伝わりません。」点線の「理由は?」の札。
// 3 「そこで、読み上げに使うという理由を添えます。」3 行目を理由つきに書き換え。ピンクの「読み上げに使う」の札が点線の札に代わる。
// 4 「理由が分かると、Claude は書かれていない場面にも広げて当てはめます。」琥珀の点線の札「ほかの読めない記号」へ矢印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, colors, FigureScene } from "./lib/kit";

const lines = [
  "{",
  "  system:",
  '    "「…」は使わない。",',
  '  messages: [{ role: "user", content: question }],',
  "}",
];

export default function Compare(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      code={{
        lines,
        y: 330,
        fontSize: 30,
        lit: [[1, 2], [2], null, [2], null],
        underlines: [{ line: 1, text: "system", color: colors.violet, beat: 0 }],
        swaps: [{ line: 2, to: '    "読み上げに使うので、読めない「…」は使わない。",', beat: 3 }],
      }}
      els={[
        {
          at: 0,
          x: 1450,
          y: 560,
          node: (
            <Card
              w={720}
              h={560}
              title="Claude に伝わること"
              color={colors.gray}
              titleColor={colors.ink}
            />
          ),
        },
        {
          at: 1,
          x: 1450,
          y: 400,
          node: <Chip text="「…」は使わない" color={colors.violet} solid font={32} />,
        },
        {
          at: 2,
          x: 1450,
          y: 530,
          out: 3,
          node: <Card w={440} h={90} color={colors.pink} dashed size={32} lines={["理由は?"]} />,
        },
        {
          at: 3,
          x: 1450,
          y: 530,
          node: <Chip text="読み上げに使う" color={colors.pink} solid font={32} />,
        },
        {
          at: 4,
          x: 1450,
          y: 700,
          node: (
            <Card
              w={500}
              h={90}
              color={colors.amber}
              dashed
              size={32}
              lines={["ほかの読めない記号"]}
            />
          ),
        },
      ]}
      arrows={[{ at: 4, from: { x: 1450, y: 575 }, to: { x: 1450, y: 650 }, color: colors.pink }]}
    />
  );
}
