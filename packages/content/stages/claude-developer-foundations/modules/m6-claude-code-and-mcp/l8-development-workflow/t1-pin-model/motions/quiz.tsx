// 文と動きの対応 (問題)
// 0 「先月の評価は、claude-opus-5-5 で実行しました。」左上の札が出る。
// 1 「今月は、プロンプトだけを変えて比べます。」2 枚目の札が出る。
// 2 「環境変数 ANTHROPIC_MODEL には、別の ID が残っています。」3 枚目の札が出る。
// 3 「モデルをそろえる指定は、どれが適切でしょうか。」A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { FactCards } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [2.2, 2, 2.6, 2.4]);
  return (
    <Stage>
      <FactCards amounts={[0, 1, 2].map((i) => progress(at(i), 0, 0.45))} />
      <Choices amounts={[0, 1, 2].map((i) => progress(at(3), i * 0.55, 0.4))} />
    </Stage>
  );
}
