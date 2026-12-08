// 文と動きの対応 (左に状況、右に選択肢)
// 0 「注文サポートは、お詫びの返信を、評価役で直させようとしています。」試す返信のカード。
// 1 「担当者ごとに、望ましい書き方が分かれています。」試した結果のカード。
// 2 「最も適切な判断は、どれでしょうか。」選択肢 A・B・C。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blocks, choices } from "./lib/quiz-data";
import { QuizScene } from "./lib/quiz";

export default function Quiz({ beats }: MotionProps) {
  return <QuizScene beats={beats} blocks={blocks} choices={choices} />;
}
