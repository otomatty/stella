// 文と動きの対応 (問題)
// 0 「夜間に返品の問い合わせを集計し、担当者が画面を閉じても続けます。」左に条件の札 1 枚目。
// 1 「ループの運用は任せ、台帳を読むツールだけを社内で動かしたいです。」左に条件の札 2 枚目。
// 2 「最も適切な構成は、どれでしょうか。」右に選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/parts";
import { CaseView, items } from "./lib/quiz-view";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 4.4, 2.2]);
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
