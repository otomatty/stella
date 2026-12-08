// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、ルールとメモを、どちらも system に書いています。」1〜3 行目を明るくし system に紫の下線。右に紫の system の枠に二つの札。
// 1 「system は、毎回のリクエストの先頭に付く欄です。」1 行目。(図は変えない)
// 2 「そのため、メモの特例が、毎回のルールと混ざります。」3 行目。メモの札をピンクの枠で囲み、赤の「ほかの注文にも毎回届く」。
// 3 「毎回変わらない決まりだけを、system に残します。」3 行目をメモのない文へ書き換え。メモの札と赤い札が薄くなる。
// 4 「その回のメモと質問は、messages の user に置きます。」4〜7 行目、6 行目を書き換え。user に青の下線。青の枠に「メモ」「質問」。
// 5 「メモは、document のタグで包んで、ルールと区別します。」6 行目。document に琥珀の下線。メモを琥珀の枠で囲み「document」の札。
// 6 「特例のメモは、その注文の問い合わせだけに届きます。」緑の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, colors, FigureScene } from "./lib/kit";
import { fixedMemo, lines, withMemo } from "./lib/code";

export default function Build(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      code={{
        lines,
        y: 300,
        fontSize: 28,
        lit: [[0, 1, 2], [0], [2], [2], [3, 4, 5, 6], [5], null],
        underlines: [
          { line: 0, text: "system", color: colors.violet, beat: 0 },
          { line: 4, text: "user", color: colors.blue, beat: 4 },
          { line: 5, text: "document", color: colors.amber, beat: 5 },
        ],
        swaps: [
          { line: 2, to: fixedMemo, beat: 3 },
          { line: 5, to: withMemo, beat: 4 },
        ],
      }}
      els={[
        {
          at: 0,
          x: 1450,
          y: 330,
          node: <Card w={760} h={260} title="system" color={colors.violet} />,
        },
        {
          at: 0,
          x: 1450,
          y: 300,
          node: <Chip text="共通のルール" color={colors.violet} solid font={32} />,
        },
        {
          at: 0,
          x: 1450,
          y: 385,
          out: 3,
          outTo: 0.2,
          node: <Chip text="この注文のメモ" color={colors.blue} solid font={32} />,
        },
        {
          at: 2,
          x: 1450,
          y: 385,
          out: 3,
          node: (
            <rect
              x={-190}
              y={-44}
              width={380}
              height={88}
              rx={14}
              fill="none"
              stroke={colors.pink}
              strokeWidth={5}
            />
          ),
        },
        {
          at: 2,
          x: 1450,
          y: 515,
          out: 3,
          node: <Chip text="ほかの注文にも毎回届く" color={colors.red} font={30} />,
        },
        {
          at: 4,
          x: 1450,
          y: 710,
          node: <Card w={760} h={250} title="messages の user" color={colors.blue} />,
        },
        { at: 4, x: 1300, y: 710, node: <Chip text="メモ" color={colors.blue} solid font={32} /> },
        { at: 4, x: 1600, y: 710, node: <Chip text="質問" color={colors.ink} font={32} /> },
        {
          at: 5,
          x: 1300,
          y: 710,
          node: (
            <rect
              x={-95}
              y={-48}
              width={190}
              height={96}
              rx={14}
              fill="none"
              stroke={colors.amber}
              strokeWidth={5}
            />
          ),
        },
        {
          at: 5,
          x: 1300,
          y: 805,
          node: <Chip text="document" color={colors.amber} mono font={28} />,
        },
        {
          at: 6,
          x: 1450,
          y: 900,
          node: <Chip text="メモは、この注文だけに届く" color={colors.green} solid font={32} />,
        },
      ]}
    />
  );
}
