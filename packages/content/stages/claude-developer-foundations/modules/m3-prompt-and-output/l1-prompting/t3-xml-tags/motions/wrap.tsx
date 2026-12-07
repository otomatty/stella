// 文と動きの対応 (左にコード、右に図)。用語「XML タグ」の文は共通処理が重ねるので beats に入らない。
// 0 「規約の本文を、document というタグで包みます。」1〜3 行目を明るくし document に琥珀の下線。右に琥珀の「資料」の札。
// 1 「依頼は、instructions というタグで包みます。」4〜6 行目を明るくし instructions に紫の下線。紫の「依頼」の札。
// 2 「申請を求める文は、document の内側に収まります。」2 行目。資料の札の申請の行をピンクの枠で囲む。
// 3 「タグの名前は、中身が分かるものにします。」1・4 行目。札の下に「document」「instructions」。
// 4 「ほかのプロンプトでも、同じ名前をそろえます。」ピンクの「同じ名前をそろえる」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, colors, FigureScene } from "./lib/kit";
import { orderLine, policyLines, tagged } from "./lib/code";

export default function Wrap(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      code={{
        lines: tagged,
        y: 330,
        fontSize: 30,
        lit: [[0, 1, 2], [3, 4, 5], [1], [0, 3], null],
        underlines: [
          { line: 0, text: "document", color: colors.amber, beat: 0 },
          { line: 3, text: "instructions", color: colors.violet, beat: 1 },
        ],
      }}
      els={[
        {
          at: 0,
          x: 1450,
          y: 400,
          node: (
            <Card w={800} h={190} title="資料" color={colors.amber} size={30} lines={policyLines} />
          ),
        },
        {
          at: 1,
          x: 1450,
          y: 690,
          node: (
            <Card
              w={800}
              h={110}
              title="依頼"
              color={colors.violet}
              size={30}
              lines={[orderLine]}
            />
          ),
        },
        {
          at: 2,
          x: 1450,
          y: 422,
          node: (
            <rect
              x={-380}
              y={-27}
              width={760}
              height={54}
              rx={10}
              fill="none"
              stroke={colors.pink}
              strokeWidth={5}
            />
          ),
        },
        {
          at: 3,
          x: 1280,
          y: 560,
          node: <Chip text="document" color={colors.amber} mono font={30} />,
        },
        {
          at: 3,
          x: 1620,
          y: 830,
          node: <Chip text="instructions" color={colors.violet} mono font={30} />,
        },
        {
          at: 4,
          x: 1450,
          y: 900,
          node: <Chip text="同じ名前をそろえる" color={colors.pink} solid font={32} />,
        },
      ]}
    />
  );
}
