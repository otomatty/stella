// 文と動きの対応 (左に利用者の連絡といまのコード、右に選択肢)
// 0 「返事が途中で終わっているのに、そのまま表示されました。」利用者の連絡 (青の吹き出し) が出る。
// 1 「コードは、どの応答も同じ表示処理に渡しています。」いまのコードの枠が出る。
// 2 「最も適切な直し方は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, Problem } from "./lib/quiz-parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [1.4, 1.4, 1.8]);
  return (
    <Stage>
      <Problem bubble={progress(at(0), 0, 0.45)} code={progress(at(1), 0, 0.45)} time={time} />
      <Choices amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))} />
    </Stage>
  );
}
