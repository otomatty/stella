// 文と動きの対応 (左に夜間の CI の枠、右に選択肢)
// 0 「夜間の CI で、人がいない状態のまま、テストを動かします。」枠が出て「人は見ていない」。
// 1 「許したいのは、テストの実行と、ファイルを読む操作だけです。」npm test・Read の札。
// 2 「ほかの操作は止めたいとき、選ぶモードはどれでしょうか。」「それ以外 止めたい」の行と、選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CiCard } from "./lib/ci-card";
import { Choices } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";
import { ITEMS } from "./lib/quiz-items";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 2.8, 3]);
  return (
    <Stage>
      <CiCard title={progress(at(0), 0, 0.5)} rows={progress(at(1), 0, 0.4)} />
      <Choices
        items={ITEMS}
        amounts={[0, 1, 2].map((i) => progress(at(2), 0.3 + i * 0.55, 0.4))}
        answerIndex={1}
      />
    </Stage>
  );
}
