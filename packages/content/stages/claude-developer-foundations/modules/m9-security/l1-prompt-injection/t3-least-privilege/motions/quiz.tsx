// 文と動きの対応 (問題)
// 0 「返品の手順を調べて答える機能が、Read と Grep だけを許可しています。」左にコードの枠。
// 1 「permissionMode は dontAsk で、Write の呼び出しは断られます。」「Write の呼び出しは、断られる」の札。
// 2 「それでも、Write は Claude から見えています。」「それでも、Write は見えている」の札。
// 3 「Write を Claude から見えなくする設定は、どれでしょうか。」問いの文と A・B・C。
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case-view";
import { choices, QUESTION } from "./lib/quiz-data";
import { progress, Stage, useBeats } from "./lib/shared";
import { Choices, Question } from "./lib/ui";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.6, 2.6, 3.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Stage>
      <CaseView
        time={frame / fps}
        stage={[progress(at(0), 0.2, 0.4), progress(at(1), 0.2, 0.4), progress(at(2), 0.2, 0.4)]}
      />
      <Question lines={QUESTION} amount={progress(at(3), 0, 0.4)} />
      <Choices
        items={choices}
        amounts={[0, 1, 2].map((i) => progress(at(3), 0.8 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}
