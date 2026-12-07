// 文と動きの対応 (左に利用者、右に Claude)
// 0 「注文サポートの返事を、電話の自動音声で読み上げています。」利用者・Claude・「電話の音声」の札。
// 1 「いまの返事には、三点リーダーが入っています。」返事の札。
// 2 「音声は、三点リーダーをうまく読めません。」二つの三点リーダーをピンクの輪で囲む。
// 3 「読めない記号のない返事にしたいと思います。」点線の「なってほしい返事」の札。
// 4 「指示を、どう書けばよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, colors, FigureScene } from "./lib/kit";

export default function Situation(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      art={{ customer: { x: 260, y: 950, s: 0.6 }, robot: { x: 1660, y: 800, s: 0.6 } }}
      els={[
        { at: 0, x: 260, y: 300, node: <Chip text="電話の音声" color={colors.blue} solid /> },
        {
          at: 1,
          x: 960,
          y: 300,
          node: (
            <Card
              w={760}
              h={170}
              title="いまの返事"
              color={colors.blue}
              size={38}
              lines={["ご返品は…七日以内に…お手続きを"]}
            />
          ),
        },
        {
          at: 2,
          x: 960,
          y: 300,
          node: (
            <text textAnchor="middle" y={13} fontSize={38} fontWeight={700} fill="none">
              ご返品は<tspan fill={colors.pink}>…</tspan>七日以内に
              <tspan fill={colors.pink}>…</tspan>お手続きを
            </text>
          ),
        },
        {
          at: 3,
          x: 960,
          y: 600,
          node: (
            <Card
              w={760}
              h={170}
              title="なってほしい返事"
              color={colors.blue}
              dashed
              size={38}
              lines={["ご返品は七日以内にお手続きを"]}
            />
          ),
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
