// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは B です。」B に緑の○。
// 1 「コマンドまで書いてあるので、守れたかを確かめられます。」B の札をピンクの枠で囲む。
// 2 「A は、何をどこまで行うかが分からないので違います。」A に赤の✕。
// 3 「C は、心がけだけで確かめられないので違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Doc } from "./lib/parts";
import { choiceItems, QUIZ_X, QUIZ_Y } from "./lib/quiz";
import { Board, colors } from "./lib/shared";
import { choices } from "./lib/problem";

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
              name="いまの状況"
              rowH={50}
              font={30}
              rows={["新しい会話のたびに、", "コミットの前のテストが抜ける"]}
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
              name="CLAUDE.md"
              nameColor={colors.violet}
              rowH={50}
              font={30}
              rows={["ここに書く約束を選ぶ"]}
            />
          ),
        },
        ...choiceItems(choices, {
          show: -1,
          right: { i: 1, at: 0 },
          wrong: [
            { i: 0, at: 2 },
            { i: 2, at: 3 },
          ],
        }),
        {
          show: 1,
          ring: { box: [QUIZ_X - 300, QUIZ_Y(1) - 80, 600, 160], from: 1, to: 2 },
          children: <g />,
        },
      ]}
    />
  );
}
