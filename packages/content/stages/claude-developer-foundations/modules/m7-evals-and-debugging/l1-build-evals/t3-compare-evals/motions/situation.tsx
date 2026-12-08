// 文と動きの対応 (左に Claude、右に札)
// 0 「注文サポートのプロンプトを、直しました。」Claude が出て、灰色の「前のプロンプト」、紫の「直したプロンプト」の札。
// 1 「前より良くなったかを、確かめたいと思います。」二つの札の間に「良くなった？」。
// 2 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, colors, Picture, progress, QuestionMark, Stage, useBeats } from "./lib/kit";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.4, 1.6]);
  return (
    <Stage>
      <Picture which="robot" x={470} y={560} size={820} amount={progress(at(0), 0, 0.5)} />
      <Chip
        x={1330}
        y={260}
        text="前のプロンプト"
        color={colors.soft}
        font={44}
        amount={progress(at(0), 0.8, 0.4)}
      />
      <Chip
        x={1330}
        y={600}
        text="直したプロンプト"
        color={colors.claude}
        solid
        font={44}
        amount={progress(at(0), 1.4, 0.4)}
      />
      <Appear x={1330} y={430} amount={progress(at(1), 0.2, 0.4)}>
        <text textAnchor="middle" y={16} fontSize={56} fontWeight={700} fill={colors.ink}>
          良くなった？
        </text>
      </Appear>
      <QuestionMark x={1710} y={460} amount={progress(at(2), 0, 0.4)} />
    </Stage>
  );
}
