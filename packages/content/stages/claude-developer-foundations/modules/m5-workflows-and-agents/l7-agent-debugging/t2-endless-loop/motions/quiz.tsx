// 文と動きの対応 (左に記録、右に選択肢)
// 0 「夜間の問い合わせ処理で、品番 P-12 の照会が、同じ失敗で続いています。」1〜3 回目の行と「⋮」が順に出る。
// 1 「記録を読むと、どの回も is_error は true で、入力も同じです。」下に「同じ入力で、同じ失敗が続く」の札をピンクの枠で囲む。
// 2 「最も適切な直し方は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { AttemptRow, Dots } from "./lib/attempts";
import { Choices } from "./lib/choices";
import { Chip, colors, Frame } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 4.4, 2.2]);
  return (
    <Stage>
      {[0, 1, 2].map((i) => (
        <AttemptRow
          key={i}
          n={i + 1}
          x={480}
          y={220 + i * 180}
          amount={progress(at(0), 0.6 + i * 0.7, 0.4)}
        />
      ))}
      <Dots x={480} y={770} amount={progress(at(0), 2.9, 0.4)} />
      <Chip
        x={480}
        y={880}
        text="同じ入力で、同じ失敗が続く"
        color={colors.ink}
        font={30}
        amount={progress(at(1), 0.8, 0.4)}
      />
      <Frame
        x={480 - 245}
        y={880 - 56}
        width={490}
        height={112}
        amount={progress(at(1), 1.4, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <Choices amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
