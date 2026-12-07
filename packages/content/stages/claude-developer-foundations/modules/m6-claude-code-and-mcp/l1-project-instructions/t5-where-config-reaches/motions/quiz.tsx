// 文と動きの対応 (左にいまの許可と届けたい先、右に選択肢)
// 0 「テストのコマンドの許可を、ホームの設定に書いています。」いまの許可の札。
// 1 「この許可を、クラウドのセッションでも効かせたいと考えています。」届けたい先の札。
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
              name="~/.claude/settings.json"
              nameColor={colors.muted}
              rowH={56}
              font={30}
              rows={[{ t: "npm run test を許可", mono: true }]}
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
              name="届けたい先"
              nameColor={colors.blue}
              rowH={56}
              font={30}
              rows={["クラウドのセッション"]}
            />
          ),
        },
        ...choiceItems(choices, { show: 2 }),
      ]}
    />
  );
}
