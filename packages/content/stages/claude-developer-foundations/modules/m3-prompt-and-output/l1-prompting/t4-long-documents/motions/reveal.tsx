// 文と動きの対応 (orders の続き。A を薄くして B を残す)
// 0 「答えは B です。」B に緑の○。A は薄くなる。
// 1 「質問を最後に置くと、試験で、答えの質が最大で三割上がりました。」紫の「最大 3 割」。
// 2 「A は、質問が規約の前にあるので違います。」A に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, FigureScene, Mark } from "./lib/kit";
import { Policy, Question } from "./lib/blocks";

export default function Reveal(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      els={[
        {
          at: 0,
          x: 560,
          y: 180,
          out: 0,
          outTo: 0.35,
          node: <Chip text="A 質問が先" color={colors.violet} font={34} />,
        },
        { at: 0, x: 560, y: 305, out: 0, outTo: 0.35, node: <Question /> },
        { at: 0, x: 560, y: 540, out: 0, outTo: 0.35, node: <Policy /> },
        { at: 0, x: 1360, y: 180, node: <Chip text="B 規約が先" color={colors.blue} font={34} /> },
        { at: 0, x: 1360, y: 415, node: <Policy /> },
        { at: 0, x: 1360, y: 650, node: <Question /> },
        { at: 0, x: 1700, y: 180, node: <Mark kind="ok" /> },
        {
          at: 1,
          x: 1360,
          y: 850,
          node: <Chip text="質問が最後: 最大 3 割" color={colors.violet} solid font={36} />,
        },
        {
          at: 2,
          x: 560,
          y: 180,
          node: (
            <g transform="translate(250 0)">
              <Mark kind="ng" />
            </g>
          ),
        },
      ]}
    />
  );
}
