// 文と動きの対応 (左に状況、右に選択肢)
// 0 「注文サポートは、すべての問い合わせを、強いモデルで答えています。」いまの処理のカード。
// 1 「簡単な質問が大半で、費用が高くなっています。」運用の記録のカード。
// 2 「最も適切な直し方は、どれでしょうか。」選択肢 A・B・C。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blocks, choices } from "./lib/quiz-data";
import { QuizScene } from "./lib/quiz";

export default function Quiz({ beats }: MotionProps) {
  return <QuizScene beats={beats} blocks={blocks} choices={choices} />;
}
