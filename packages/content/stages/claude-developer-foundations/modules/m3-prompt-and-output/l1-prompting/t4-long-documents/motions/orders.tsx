// 文と動きの対応 (二つの並べ方を左右に)
// 0 「規約と質問の並べ方は、二通りあります。」左に A (質問、規約の順)、右に B (規約、質問の順)。
// 1 「A は、質問を先頭に書いて、そのあとに規約を置きます。」A をピンクの枠で囲む。
// 2 「B は、規約を先頭に置いて、質問を最後に書きます。」枠が B へ移る。
// 3 「答えの質が上がりやすいのは、どちらでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, FigureScene } from "./lib/kit";
import { Frame, Policy, Question } from "./lib/blocks";

export default function Orders(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      els={[
        { at: 0, x: 560, y: 180, node: <Chip text="A 質問が先" color={colors.violet} font={34} /> },
        { at: 0, x: 560, y: 305, node: <Question /> },
        { at: 0, x: 560, y: 540, node: <Policy /> },
        { at: 0, x: 1360, y: 180, node: <Chip text="B 規約が先" color={colors.blue} font={34} /> },
        { at: 0, x: 1360, y: 415, node: <Policy /> },
        { at: 0, x: 1360, y: 650, node: <Question /> },
        { at: 1, x: 560, y: 440, out: 2, node: <Frame w={480} h={560} color={colors.pink} /> },
        { at: 2, x: 1360, y: 440, node: <Frame w={480} h={560} color={colors.pink} /> },
        {
          at: 3,
          x: 960,
          y: 480,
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
