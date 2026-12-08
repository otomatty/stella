// 文と動きの対応 (左に親の会話とサブエージェント、右に選択肢)
// 0 「親のエージェントが、配送先を会社の住所に変えると決めました。」親の会話の札が出る。
// 1 「サブエージェントが書いた確認メールは、元の住所のままでした。」橙の枠と、確認メールの札が出る。
// 2 「原因として最も適切なのは、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case";
import { Choices } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.6, 2.4]);
  return (
    <Stage>
      <CaseView
        card={progress(at(0), 0, 0.4)}
        box={progress(at(1), 0, 0.4)}
        mail={progress(at(1), 0.5, 0.4)}
      />
      <Choices amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
