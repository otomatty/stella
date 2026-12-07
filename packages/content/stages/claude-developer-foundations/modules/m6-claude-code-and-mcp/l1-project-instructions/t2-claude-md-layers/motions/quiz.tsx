// 文と動きの対応 (左に 2 つの約束のファイル、右に選択肢)
// 0 「チームの CLAUDE.md には、コミットの前のテストが書いてあります。」チームの札 (青の名前)。
// 1 「自分用の CLAUDE.local.md には、テスト省略と書きました。」自分用の札 (灰色の名前)。
// 2 「最も適切な説明は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Doc } from "./lib/parts";
import { choices } from "./lib/problem";
import { choiceItems } from "./lib/quiz";
import { Board, colors } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  return (
    <Board
      beats={beats}
      items={[
        {
          show: 0,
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
          show: 1,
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
        ...choiceItems(choices, { show: 2 }),
      ]}
    />
  );
}
