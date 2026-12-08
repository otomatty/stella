// 文と動きの対応 (左に運用チームの連絡といまのコード、右に選択肢)
// 0 「全部のリクエストに、同じ custom_id の nightly を付けて送りました。」いまのコードが出る。
// 1 「結果を見ても、どの問い合わせの結果か分かりません。」運用チームの連絡 (青の吹き出し) が出る。
// 2 「最も適切な直し方は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/quiz-kit";
import { choices, Problem } from "./lib/quiz-parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.8, 3.0, 2.2]);
  return (
    <Stage>
      <Problem code={progress(at(0), 0, 0.45)} bubble={progress(at(1), 0, 0.45)} time={time} />
      <Choices
        choices={choices}
        correct={0}
        amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))}
      />
    </Stage>
  );
}
