// 問題の場面。左に、サーバーの説明にあった起動コマンド、右に選択肢。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Choices } from "./lib/choices";
import { choiceLines, command, PANE } from "./lib/code-lines";
import { colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 4.0, 2.2]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Stage>
      <g opacity={progress(at(0), 0, 0.4)}>
        <text x={34} y={395} fontSize={32} fontWeight={600} fill={colors.ink}>
          サーバーの説明にあった起動コマンド
        </text>
        <CodePane lines={command} {...PANE} y={430} width={1000} time={frame / fps} />
      </g>
      <Choices lines={choiceLines} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
