// 文と動きの対応 (左に依頼と Skill、右に選択肢)
// 0 「月次の返品集計を頼んでも、Skill が使われません。」依頼の札が出て、矢印と赤の ✕。
// 1 「説明は短く、本文の手順は正しく書けています。」Skill の枠と二つの札が出る。
// 2 「直す場所は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, progress, Stage, useBeats } from "./lib/kit";
import { choices } from "./lib/quiz-data";
import { Left } from "./lib/quiz-left";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Left
        request={progress(at(0), 0, 0.4)}
        link={progress(at(0), 0.3, 0.4)}
        cross={progress(at(0), 0.6, 0.3)}
        skill={progress(at(1), 0, 0.45)}
      />
      <Choices
        items={choices}
        correct={0}
        amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))}
      />
    </Stage>
  );
}
