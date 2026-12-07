// 文と動きの対応 (左に記録、右に選択肢)
// 0 「答えは A です。」A に緑の ○。
// 1 「無効な入力の失敗は、止めて品番を確認し、上限も足します。」3 回目の行が薄くなり赤い ✕。2 回目の行から青い「利用者に品番を確認」へ矢印。
// 2 「B は、上限になるまで無駄な照会が続くので、違います。」B に ✕。
// 3 「C は、待っても品番は変わらないので、違います。」C に ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { AskUserBox, AttemptRow, Right } from "./lib/attempts";
import { Choices } from "./lib/choices";
import { colors, Cross } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 4.0, 3.6, 3.2]);
  const stop = progress(at(1), 0.4, 0.5);
  return (
    <Stage>
      <AttemptRow n={1} y={220} x={480} />
      <AttemptRow n={2} y={400} x={480} />
      <AttemptRow n={3} y={580} x={480} opacity={1 - stop * 0.6} />
      <Cross x={810} y={580} amount={stop} size={30} />
      <Right x1={750} x2={880} y={400} amount={progress(at(1), 0.9, 0.4)} color={colors.a} />
      <AskUserBox x={1010} y={400} amount={progress(at(1), 0.9, 0.4)} />
      <Appear x={480} y={770} amount={1}>
        <text
          textAnchor="middle"
          fontSize={56}
          fontWeight={700}
          fill={colors.ink}
          opacity={1 - stop}
        >
          ⋮
        </text>
      </Appear>
      <Choices
        answer={progress(at(0))}
        rejectB={progress(at(2), 1.2, 0.3)}
        rejectC={progress(at(3), 1.2, 0.3)}
      />
    </Stage>
  );
}
