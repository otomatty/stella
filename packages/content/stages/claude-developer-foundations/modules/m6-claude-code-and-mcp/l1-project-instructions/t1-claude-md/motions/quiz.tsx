// 文と動きの対応 (左に状況と CLAUDE.md、右に選択肢)
// 0 「新しい会話のたびに、コミット前のテストが抜けています。」状況の札。
// 1 「CLAUDE.md に約束を書いて、防ぎたいと思います。」CLAUDE.md の札 (紫の名前)。
// 2 「最も適切な書き方は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Doc } from "./lib/parts";
import { choiceItems } from "./lib/quiz";
import { Board, colors } from "./lib/shared";
import { choices } from "./lib/problem";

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
              name="いまの状況"
              rowH={50}
              font={30}
              rows={["新しい会話のたびに、", "コミットの前のテストが抜ける"]}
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
              name="CLAUDE.md"
              nameColor={colors.violet}
              rowH={50}
              font={30}
              rows={["ここに書く約束を選ぶ"]}
            />
          ),
        },
        ...choiceItems(choices, { show: 2 }),
      ]}
    />
  );
}
