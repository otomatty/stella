// 文と動きの対応 (左は問題と同じ。右に選択肢)
// 0 「答えは A です。」A に緑の○。
// 1 「コマンドのあるサーバーは、command と args で書きます。」A を保つ。左のコードをピンクの枠で囲む。
// 2 「B は、コネクターの書き方で、手元のサーバーにはつなげません。」B が薄くなり ✕。
// 3 「C は、URL があるサーバーの書き方です。」C が薄くなり ✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Choices } from "./lib/choices";
import { choiceLines, command, PANE } from "./lib/code-lines";
import { colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 4.4, 3.6, 3.0]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Stage>
      <text x={34} y={395} fontSize={32} fontWeight={600} fill={colors.ink}>
        サーバーの説明にあった起動コマンド
      </text>
      <CodePane lines={command} {...PANE} y={430} width={1000} time={frame / fps} />
      <rect
        x={14}
        y={420}
        width={1020}
        height={110}
        rx={20}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.2))}
      />
      <Choices
        lines={choiceLines}
        answer={progress(at(0))}
        rejects={[0, progress(at(2), 0.4, 0.3), progress(at(3), 0.4, 0.3)]}
      />
    </Stage>
  );
}
