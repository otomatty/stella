// 文と動きの対応 (左に規約と質問、右に Claude)。用語「長い資料」の文は共通処理が重ねるので beats に入らない。
// 0 「注文サポートに、三万トークンの返品規約があります。」縦に長い規約の札と Claude。
// 1 「利用者の質問は、特装本の返送期限です。」紫の質問の札。
// 2 「規約の細かい条文まで踏まえて、答えさせたいと思います。」規約全体を、ピンクの枠で囲む。
// 3 「規約と質問を、どの順に並べればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, FigureScene } from "./lib/kit";
import { Frame, Policy, Question } from "./lib/blocks";

export default function Situation(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      art={{ robot: { x: 1660, y: 800, s: 0.6 } }}
      els={[
        { at: 0, x: 560, y: 520, node: <Policy w={600} h={440} /> },
        { at: 1, x: 1150, y: 520, node: <Question w={520} h={130} title="利用者の質問" /> },
        { at: 2, x: 560, y: 520, node: <Frame w={650} h={490} color={colors.pink} /> },
        {
          at: 3,
          x: 1660,
          y: 250,
          node: (
            <text textAnchor="middle" fontSize={190} fontWeight={700} fill={colors.pink}>
              ?
            </text>
          ),
        },
      ]}
    />
  );
}
