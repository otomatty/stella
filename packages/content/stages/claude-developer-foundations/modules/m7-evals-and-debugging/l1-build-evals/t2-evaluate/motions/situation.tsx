// 文と動きの対応 (左に利用者、右に Claude)
// 0 「注文サポートが、返品の問い合わせに答えています。」利用者と Claude が出る。青い「返品できますか」の札。
// 1 「基準は、規約どおりの期限を答えることです。」ピンクの札「基準: 期限を答える」。
// (用語「性能」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 2 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, Picture, progress, QuestionMark, Stage, useBeats } from "./lib/kit";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.2, 1.6]);
  return (
    <Stage>
      <Picture which="customer" x={430} y={560} size={800} amount={progress(at(0), 0, 0.5)} />
      <Picture which="robot" x={1450} y={600} size={720} amount={progress(at(0), 0.2, 0.5)} />
      <Chip
        x={430}
        y={170}
        text="返品できますか"
        color={colors.input}
        solid
        font={44}
        amount={progress(at(0), 1, 0.4)}
      />
      <Chip
        x={1450}
        y={190}
        text="基準: 期限を答える"
        color={colors.accent}
        solid
        font={44}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <QuestionMark x={940} y={420} amount={progress(at(2), 0, 0.4)} />
    </Stage>
  );
}
