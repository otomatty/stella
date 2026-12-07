// 文と動きの対応 (左に札、右に Claude)
// 0 「返品の回答五件を、モデルの採点器が採点しました。」Claude が出て、「返品の回答 5 件」「採点器」の札。
// 1 「人も、同じ五件を採点しました。」青い「人」の札。
// 2 「どちらも、五件のうち四件を通しました。」「どちらも 4 / 5 件」。
// 3 「採点器が、人と同じ判断をしているかを、確かめたいと思います。」「同じ判断？」。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, colors, Picture, progress, QuestionMark, Stage, useBeats } from "./lib/kit";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 2.4, 3, 3.6, 1.6]);
  return (
    <Stage>
      <Picture which="robot" x={1480} y={580} size={780} amount={progress(at(0), 0, 0.5)} />
      <Chip
        x={560}
        y={200}
        text="返品の回答 5 件"
        color={colors.soft}
        font={44}
        amount={progress(at(0), 0.6, 0.4)}
      />
      <Chip
        x={560}
        y={350}
        text="採点器"
        color={colors.claude}
        solid
        font={44}
        amount={progress(at(0), 1.4, 0.4)}
      />
      <Chip
        x={560}
        y={500}
        text="人"
        color={colors.input}
        solid
        font={44}
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Appear x={560} y={680} amount={progress(at(2), 0.2, 0.4)}>
        <text textAnchor="middle" y={16} fontSize={60} fontWeight={700} fill={colors.ink}>
          どちらも 4 / 5 件
        </text>
      </Appear>
      <Appear x={560} y={820} amount={progress(at(3), 0.2, 0.4)}>
        <text textAnchor="middle" y={16} fontSize={52} fontWeight={700} fill={colors.accent}>
          同じ判断？
        </text>
      </Appear>
      <QuestionMark x={1000} y={470} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
