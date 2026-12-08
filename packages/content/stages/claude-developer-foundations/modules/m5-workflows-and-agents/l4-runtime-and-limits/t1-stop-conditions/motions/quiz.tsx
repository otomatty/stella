// 文と動きの対応 (問題)
// 0 「返品の問い合わせの集計を、エージェントに任せました。」左に ResultMessage の札 (type・subtype) が出る。
// 1 「終了の結果の subtype は、error_max_budget_usd でした。」subtype の行をピンクの枠で囲む。
// 2 「最も適切な画面表示は、どれでしょうか。」右に選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/parts";
import { CaseView, items } from "./lib/quiz-view";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.8, 2.6]);
  return (
    <Stage>
      <CaseView sheet={progress(at(0), 0.3, 0.4)} frame={progress(at(1), 0.5, 0.3)} />
      <Choices
        items={items}
        correct={1}
        amounts={[0, 1, 2].map((i) => progress(at(2), 0.3 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}
