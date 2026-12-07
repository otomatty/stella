// 文と動きの対応 (左に運用チームの依頼、右に選択肢)
// 0 「毎晩 23 時に、その日の問い合わせ 3,000 件を分類します。」依頼の 1 行目が出る。
// 1 「結果は、翌朝 9 時までに使えれば十分です。」依頼の 2 行目が出る。
// 2 「最も適切な送り方は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/quiz-kit";
import { Request, choices } from "./lib/quiz-parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 2.4, 2.4]);
  return (
    <Stage>
      <Request lines={[progress(at(0), 0, 0.45), progress(at(1), 0, 0.45)]} />
      <Choices
        choices={choices}
        correct={1}
        amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))}
      />
    </Stage>
  );
}
