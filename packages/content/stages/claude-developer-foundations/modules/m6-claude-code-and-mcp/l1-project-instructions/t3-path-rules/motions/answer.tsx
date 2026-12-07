// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは A です。」A に緑の○。
// 1 「paths で絞ると、配送のテストを扱うときだけ読み込まれます。」A の札をピンクの枠で囲む。
// 2 「B は、毎回読み込まれてしまうので違います。」B に赤の✕。
// 3 「C は、ほかの作業にも配送の約束が届くので違います。」C に赤の✕。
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
              name="配送テストの約束"
              nameColor={colors.violet}
              rowH={50}
              font={30}
              rows={["配送のテストを触るときだけ", "効かせたい"]}
            />
          ),
        },
        {
          show: -1,
          children: (
            <Doc
              x={100}
              y={560}
              w={860}
              name=".claude/rules/"
              nameColor={colors.ink}
              rowH={50}
              font={30}
              rows={["ここに置く約束の書き方を選ぶ"]}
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
