// 文と動きの対応 (左に状況、右に選択肢)
// 0 「注文サポートは、返信の構成と本文を、1 回の呼び出しで作っています。」いまの処理のカード。
// 1 「返品の期限が書かれていない返信が、続けて出ました。」利用者の連絡 (青)。
// 2 「最も適切な直し方は、どれでしょうか。」選択肢 A・B・C。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blocks, choices } from "./lib/quiz-data";
import { QuizScene } from "./lib/quiz";

export default function Quiz({ beats }: MotionProps) {
  return <QuizScene beats={beats} blocks={blocks} choices={choices} />;
}
