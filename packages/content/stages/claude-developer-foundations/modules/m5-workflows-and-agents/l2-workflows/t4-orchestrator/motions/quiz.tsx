// 文と動きの対応 (左に状況、右に選択肢)
// 0 「注文サポートの開発で、機能を足す依頼が、次々に届きます。」依頼のカード。
// 1 「直すファイルの数と中身は、依頼ごとに違います。」条件のカード。
// 2 「最も適切な形は、どれでしょうか。」選択肢 A・B・C。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blocks, choices } from "./lib/quiz-data";
import { QuizScene } from "./lib/quiz";

export default function Quiz({ beats }: MotionProps) {
  return <QuizScene beats={beats} blocks={blocks} choices={choices} />;
}
