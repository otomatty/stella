// 文と動きの対応 (場面 → やりたいこと → 問い)
// 0 「注文サポートは、発送案内の下書きを、届いた順に画面へ出しています。」画面に文字が順に出る。
// 1 「書き終わったら、画面に「完了」と出します。」「完了」の札が出る。
// 2 「ただし、出力の上限で切れたときは、「上限で中断」と出したいと思います。」「上限で中断」の札が出る。
// 3 「どの時点で、どちらかを決めればよいでしょうか。」「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, progress, QuestionMark, Screen, Stage, useBeats } from "./lib/kit";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats, [5.4, 3.4, 5.4, 3.4]);
  const n = 30 * progress(at(0), 0.6, 3.6);
  return (
    <Stage>
      <Screen
        x={470}
        y={230}
        w={980}
        h={380}
        font={40}
        amount={progress(at(0), 0, 0.5)}
        title="発送案内の下書き"
        lines={[
          { text: "発送のご案内です。ご注文の商品は、", n },
          { text: "明日の午前中にお届けします。", n: n - 17 },
        ]}
      />
      <Chip
        x={760}
        y={730}
        text="完了"
        color={colors.ok}
        solid
        font={44}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Chip
        x={1160}
        y={730}
        text="上限で中断"
        color={colors.error}
        solid
        font={44}
        amount={progress(at(2), 0.8, 0.4)}
      />
      <QuestionMark x={1640} y={480} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
