// 文と動きの対応 (左に規約の札、右に Claude)
// 0 「注文サポートは、返品の規約を渡して、質問に答えさせています。」規約の札と Claude。
// 1 「規約には、次の手順で申請してください、とあります。」申請を求める行をピンクの枠で囲む。
// 2 「この文は、返品を申請する人に向けた説明です。」青の「申請する人向け」の札。
// 3 「Claude には、これも規約の一部として読ませたいと思います。」点線の枠で規約全体を囲み、「規約の一部」の札。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, colors, FigureScene } from "./lib/kit";
import { policyLines } from "./lib/code";

export default function Situation(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      art={{ robot: { x: 1660, y: 800, s: 0.6 } }}
      els={[
        {
          at: 0,
          x: 680,
          y: 470,
          node: (
            <Card
              w={1000}
              h={200}
              title="返品の規約"
              color={colors.blue}
              size={38}
              lines={policyLines}
            />
          ),
        },
        {
          at: 1,
          x: 680,
          y: 497,
          node: (
            <rect
              x={-470}
              y={-34}
              width={940}
              height={68}
              rx={12}
              fill="none"
              stroke={colors.pink}
              strokeWidth={5}
            />
          ),
        },
        {
          at: 2,
          x: 680,
          y: 650,
          node: <Chip text="申請する人向けの説明" color={colors.blue} solid font={34} />,
        },
        {
          at: 3,
          x: 680,
          y: 470,
          node: (
            <rect
              x={-520}
              y={-120}
              width={1040}
              height={240}
              rx={22}
              fill="none"
              stroke={colors.amber}
              strokeWidth={5}
              strokeDasharray="12 9"
            />
          ),
        },
        {
          at: 3,
          x: 680,
          y: 800,
          node: <Chip text="規約の一部として読ませたい" color={colors.amber} font={34} />,
        },
        {
          at: 4,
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
