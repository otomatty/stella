// 文と動きの対応 (左にコード、右に図)
// 0 「もう一度 issue を呼ぶと、結果はいくつでしょうか。」10 行目を書いて明るくする。図の下に選択肢を出す。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 0: 前の場面末尾の図に A [1044,822,260,92]、B [1330,822,260,92]、C [1616,822,260,92] を追加。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  IssuerCanvas,
  IssuerChoices,
  IssuerCode,
  IssuerDiagram,
  useMotionTime,
} from "./issuer-parts";

export default function IssuerSecondQuiz({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.6]);
  return (
    <IssuerCanvas>
      <IssuerCode
        time={time}
        callsShown={1}
        lit={[
          { at: -0.3, lines: [9] },
          { at: beats[0].start, lines: [10] },
        ]}
        swaps={[{ line: 10, at: beats[0].start }]}
      />
      <IssuerDiagram seat={11} />
      <IssuerChoices reveal={progress(0, 0.1, 0.45)} />
    </IssuerCanvas>
  );
}
