// 問題の場面。左に、書いたリクエスト (tools が空)、右に選択肢。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Choices } from "./lib/choices";
import { choiceLines, missing, PANE } from "./lib/code-lines";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 2.4, 2.0]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Stage>
      <g opacity={progress(at(0), 0, 0.4)}>
        <CodePane lines={missing} {...PANE} y={300} width={1000} time={frame / fps} />
      </g>
      <Choices lines={choiceLines} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
