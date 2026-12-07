// 文と動きの対応 (左に別の処理の請求、右に選択肢)
// 0 「別の処理の請求は、入力が 150 ドル、出力が 90 ドルです。」通常の請求が出る。
// 1 「この処理も、急ぎではないのでバッチに切り替えます。」下に「バッチに切り替える」の札が出る。
// 2 「バッチで送ったときの費用は、いくらでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/quiz-kit";
import { Bill, choices } from "./lib/quiz-parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.2, 3.0]);
  return (
    <Stage>
      <Bill bill={progress(at(0), 0, 0.5)} arrow={progress(at(1), 0, 0.4)} />
      <Choices
        choices={choices}
        correct={0}
        amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))}
      />
    </Stage>
  );
}
