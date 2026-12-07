// 文と動きの対応 (左に実行 41・42 の記録、右に選択肢 3 枚)
// 0 「実行 41 と実行 42 の記録が、残っています。」2 枚の記録が出る。
// 1 「指示が変わり、評価のセットも変わっています。」実行 42 の指示と評価のセットの札をピンクの枠で囲む。
// 2 「合格は、18 件から 17 件に減りました。」2 枚の合格の数をピンクの枠で囲む。
// 3 「指示の影響を調べる方法は、どれが最も適切でしょうか。」選択肢 3 枚が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, Runs } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Runs
        amounts={[progress(at(0), 0, 0.45), progress(at(0), 0.4, 0.45)]}
        ring={progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3))}
        numbers={progress(at(2), 0, 0.4) * (1 - progress(at(3), 0, 0.3))}
      />
      <Choices amounts={[0, 1, 2].map((i) => progress(at(3), 0.3 + i * 0.55, 0.4))} />
    </Stage>
  );
}
