// 文と動きの対応 (左に Bash の呼び出しの枠、右に選択肢)
// 0 「Bash で、ファイルを消す rm の命令が、呼ばれることがあります。」枠が出て、rm -rf dist の札。
// 1 「この呼び出しは、実行の前に、必ず止めたいと思います。」「実行の前に、必ず止めたい」の文。
// 2 「最も適切な設定は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CallCard } from "./lib/call-card";
import { Choices } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";
import { ITEMS } from "./lib/quiz-items";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 3, 1.8]);
  return (
    <Stage>
      <CallCard amount={progress(at(0), 0, 0.5)} note={progress(at(1), 0, 0.4)} />
      <Choices
        items={ITEMS}
        amounts={[0, 1, 2].map((i) => progress(at(2), 0.3 + i * 0.55, 0.4))}
        answerIndex={0}
      />
    </Stage>
  );
}
