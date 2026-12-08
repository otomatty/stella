// 文と動きの対応 (左にコード、右に図)。用語「few-shot」の文は共通処理が重ねるので beats に入らない。
// 0 「指示のあとに、要約の例を足します。」2〜6 行目を明るくし、右に琥珀の「例を足す」の札。
// 1 「例は、実際の問い合わせに近いものにします。」3〜5 行目。青の「実際の用途に近い」の札。
// 2 「返品のほかに、変更や再発行など、種類の違う例も入れます。」琥珀の札「返品」「変更」「再発行」。
// 3 「似た例ばかりだと、意図しない癖まで真似されるからです。」赤の「同じ形ばかり」から「癖まで真似する」へ矢印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, FigureScene } from "./lib/kit";
import { withExamples } from "./lib/code";

export default function AddExamples(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      code={{
        lines: withExamples,
        y: 300,
        fontSize: 28,
        lit: [
          [1, 2, 3, 4, 5],
          [2, 3, 4],
          [2, 3, 4],
          [2, 3, 4],
        ],
      }}
      els={[
        {
          at: 0,
          x: 1450,
          y: 300,
          node: <Chip text="例を足す" color={colors.amber} solid font={34} />,
        },
        {
          at: 1,
          x: 1450,
          y: 440,
          node: <Chip text="実際の用途に近い" color={colors.blue} font={32} />,
        },
        { at: 2, x: 1290, y: 580, node: <Chip text="返品" color={colors.amber} font={32} /> },
        { at: 2, x: 1440, y: 580, node: <Chip text="変更" color={colors.amber} font={32} /> },
        { at: 2, x: 1600, y: 580, node: <Chip text="再発行" color={colors.amber} font={32} /> },
        { at: 3, x: 1450, y: 730, node: <Chip text="同じ形ばかり" color={colors.red} font={32} /> },
        {
          at: 3,
          x: 1450,
          y: 880,
          node: <Chip text="癖まで真似する" color={colors.red} solid font={32} />,
        },
      ]}
      arrows={[{ at: 3, from: { x: 1450, y: 775 }, to: { x: 1450, y: 828 }, color: colors.red }]}
    />
  );
}
