// 文と動きの対応 (答え)
// 0 「答えは A です。」 A に緑の丸。
// 1 「type が text のブロックを選べば、位置が変わっても取れます。」 text のブロックをピンクの枠で囲む。
// 2 「B は、ブロックの順が変わると、また取りこぼします。」 B に赤い ✕。
// 3 「C は、文ではなくブロックの配列を出すので、違います。」 C に赤い ✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Diagram, useBeatProgress, useSeconds } from "./lib/parts";
import { CODE_LINE, Choices, QuizLeft } from "./lib/quiz";

export default function Answer({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  return (
    <Diagram>
      <CodePane lines={[CODE_LINE]} x={40} y={270} width={940} time={time} />
      <QuizLeft ringText={progress(1)} />
      <Choices answer={progress(0)} reject={[0, progress(2), progress(3)]} />
    </Diagram>
  );
}
