// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは C です。」C に緑の○。
// 1 「クラウドは、リポジトリを取得した状態から始まるからです。」C の札をピンクの枠で囲む。
// 2 「A と B は、自分の端末にだけあるので、届きません。」A と B に赤の✕。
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
              name="~/.claude/settings.json"
              nameColor={colors.muted}
              rowH={56}
              font={30}
              rows={[{ t: "npm run test を許可", mono: true }]}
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
              name="届けたい先"
              nameColor={colors.blue}
              rowH={56}
              font={30}
              rows={["クラウドのセッション"]}
            />
          ),
        },
        ...choiceItems(choices, {
          show: -1,
          right: { i: 2, at: 0 },
          wrong: [
            { i: 0, at: 2 },
            { i: 1, at: 2 },
          ],
        }),
        {
          show: -1,
          ring: { box: [QUIZ_X - 300, QUIZ_Y(2) - 80, 600, 160], from: 1, to: 2 },
          children: <g />,
        },
      ]}
    />
  );
}
