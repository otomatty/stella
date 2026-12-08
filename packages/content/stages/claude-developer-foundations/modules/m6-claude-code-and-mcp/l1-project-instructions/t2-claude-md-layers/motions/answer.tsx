// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは B です。」B に緑の○。
// 1 「どちらのファイルも、続けて読み込まれます。」2 枚の札をピンクの枠で囲む。
// 2 「A は、置き換える仕組みがないので違います。」A に赤の✕。
// 3 「C は、優先する決まりがないので違います。」C に赤の✕。
// 4 「食い違うと、Claude はどちらかを選ぶかもしれません。」2 枚の札をまとめてピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Doc, docHeight } from "./lib/parts";
import { choices } from "./lib/problem";
import { choiceItems } from "./lib/quiz";
import { Board, colors } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  return (
    <Board
      beats={beats}
      items={[
        {
          show: -1,
          ring: { box: [100, 300, 860, docHeight(2, 50)], from: 1, to: 2 },
          children: (
            <Doc
              x={100}
              y={300}
              w={860}
              name="チームの CLAUDE.md"
              nameColor={colors.blue}
              rowH={50}
              font={30}
              rows={["コミットの前に、", "npm test を走らせる"]}
            />
          ),
        },
        {
          show: -1,
          ring: { box: [100, 560, 860, docHeight(1, 50)], from: 1, to: 2 },
          children: (
            <Doc
              x={100}
              y={560}
              w={860}
              name="自分用の CLAUDE.local.md"
              nameColor={colors.muted}
              rowH={50}
              font={30}
              rows={["テストは省略してよい"]}
            />
          ),
        },
        { show: -1, ring: { box: [100, 300, 860, 402], from: 4 }, children: <g /> },
        ...choiceItems(choices, {
          show: -1,
          right: { i: 1, at: 0 },
          wrong: [
            { i: 0, at: 2 },
            { i: 2, at: 3 },
          ],
        }),
      ]}
    />
  );
}
