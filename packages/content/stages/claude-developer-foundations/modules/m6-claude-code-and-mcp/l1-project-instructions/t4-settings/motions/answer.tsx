// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは A です。」A に緑の○。
// 1 「プロジェクトの設定に書いて入れると、全員に届きます。」A の札をピンクの枠で囲む。
// 2 「B は、自分のすべてのプロジェクトに効くだけなので違います。」B に赤の✕。
// 3 「C は、自分にだけ効いて、リポジトリにも入らないので違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Doc } from "./lib/parts";
import { choices } from "./lib/problem";
import { choiceItems, QUIZ_X, QUIZ_Y } from "./lib/quiz";
import { Board, colors } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  return (
    <Board
      beats={beats}
      items={[
        {
          show: -1,
          children: (
            <Doc
              x={100}
              y={300}
              w={860}
              name="確認なしで許可したい"
              rowH={56}
              font={30}
              rows={[{ t: "npm run test", mono: true }]}
            />
          ),
        },
        {
          show: -1,
          children: (
            <Doc
              x={100}
              y={540}
              w={860}
              name="届けたい相手"
              nameColor={colors.blue}
              rowH={56}
              font={30}
              rows={["プロジェクトの全員"]}
            />
          ),
        },
        ...choiceItems(choices, {
          show: -1,
          right: { i: 0, at: 0 },
          wrong: [
            { i: 1, at: 2 },
            { i: 2, at: 3 },
          ],
        }),
        {
          show: -1,
          ring: { box: [QUIZ_X - 300, QUIZ_Y(0) - 80, 600, 160], from: 1, to: 2 },
          children: <g />,
        },
      ]}
    />
  );
}
