// 文と動きの対応 (左に結果の記録、右に選択肢)
// 0 「バッチが終わり、5 件の結果の種類が並んでいます。」結果の記録が出る。
// 1 「分類の結果が無い問い合わせを、すべて洗い出します。」記録はそのまま。
// 2 「洗い出す対象は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/quiz-kit";
import { choices, Records } from "./lib/quiz-parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.4, 3.4, 2.2]);
  return (
    <Stage>
      <Records amount={progress(at(0), 0, 0.5)} time={time} />
      <Choices
        choices={choices}
        correct={0}
        amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))}
      />
    </Stage>
  );
}
