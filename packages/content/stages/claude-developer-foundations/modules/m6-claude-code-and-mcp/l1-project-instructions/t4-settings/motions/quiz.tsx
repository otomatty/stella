// 文と動きの対応 (左に許可したいことと届けたい相手、右に選択肢)
// 0 「チーム全員で、テストのコマンドを確認なしで許可したいと考えています。」許可したいコマンドの札。
// 1 「許可の設定を、どのファイルに書くかを選びます。」届けたい相手の札。
// 2 「最も適切なのは、どれでしょうか。」選択肢 A・B・C が順に出る。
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
              name="確認なしで許可したい"
              rowH={56}
              font={30}
              rows={[{ t: "npm run test", mono: true }]}
            />
          ),
        },
        {
          show: 1,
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
        ...choiceItems(choices, { show: 2 }),
      ]}
    />
  );
}
