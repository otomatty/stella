// 文と動きの対応 (問題)
// 0 「商品の取り寄せを調べる検索が、pause_turn で返ってきました。」左に条件の札 1 枚目。
// 1 「結論はまだ無く、お客様には答えを出せていません。」左に条件の札 2 枚目。
// 2 「最も適切な続け方は、どれでしょうか。」右に選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/parts";
import { CaseView, items } from "./lib/quiz-view";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 3.6, 2.4]);
  return (
    <Stage>
      <CaseView first={progress(at(0), 0.3, 0.4)} second={progress(at(1), 0.3, 0.4)} />
      <Choices
        items={items}
        correct={0}
        amounts={[0, 1, 2].map((i) => progress(at(2), 0.3 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}
