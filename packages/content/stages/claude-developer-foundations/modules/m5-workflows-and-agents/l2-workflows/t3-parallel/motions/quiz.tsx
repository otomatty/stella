// 文と動きの対応 (左に状況、右に選択肢)
// 0 「注文サポートは、答えの作成と、不適切な依頼の確認を、順に呼んでいます。」いまの処理のカード。
// 1 「確認の結果は、答えの作成に使いません。」条件のカード。
// 2 「最も適切な直し方は、どれでしょうか。」選択肢 A・B・C。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blocks, choices } from "./lib/quiz-data";
import { QuizScene } from "./lib/quiz";

export default function Quiz({ beats }: MotionProps) {
  return <QuizScene beats={beats} blocks={blocks} choices={choices} />;
}
