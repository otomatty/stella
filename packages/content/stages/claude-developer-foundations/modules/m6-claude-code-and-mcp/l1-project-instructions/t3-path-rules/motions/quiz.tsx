// 文と動きの対応 (左に状況とルールのフォルダー、右に選択肢)
// 0 「配送のテストを触るときだけ、効かせたい約束があります。」状況の札 (紫の名前)。
// 1 「約束のファイルは、ルールのフォルダーに置きます。」ルールのフォルダーの札。
// 2 「最も適切な書き方は、どれでしょうか。」選択肢 A・B・C が順に出る。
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
              name="配送テストの約束"
              nameColor={colors.violet}
              rowH={50}
              font={30}
              rows={["配送のテストを触るときだけ", "効かせたい"]}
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
              name=".claude/rules/"
              nameColor={colors.ink}
              rowH={50}
              font={30}
              rows={["ここに置く約束の書き方を選ぶ"]}
            />
          ),
        },
        ...choiceItems(choices, { show: 2 }),
      ]}
    />
  );
}
