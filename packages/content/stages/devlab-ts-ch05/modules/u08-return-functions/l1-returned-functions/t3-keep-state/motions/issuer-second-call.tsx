// 文と動きの対応 (左にコード、右に図)
// 0 「答えは C の 12 です。」10 行目を明るくしたまま、C にチェックを出す。
// 1 「A の 10 は、nextSeat を置いたときの値です。」2 行目を明るくし、A にバツを出す。
// 2 「B の 11 は、一度目に返した値です。」9 行目を明るくし、B にバツを出す。
// 3 「二度目も、同じ nextSeat を読みます。」10 行目を明るくし、箱への線を強調する。
// 4 「11 から一つ進めて、12 になります。」4 行目を明るくし、箱の値を 12 に替える。
// 5 「進めた 12 が、二度目の結果です。」10 行目を明るくし、結果の 11 の下に 12 を出す。
// 6 「nextSeat に 10 を入れるのは、issue を作るときの一度だけです。」8 行目を明るくし、issue の札を囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 0〜2: 問題の場面末尾の図と選択肢。C、A、B の順に印が残る。
// 3: 箱と関数の間の線を強調する [1353,359,184,34]。
// 4: 線の強調を消し、箱 [1080,290,270,172] の値を 12 にする。
// 5: 結果 [1080,546,350,254] に札「12」 [1191,711,128,72] を追加。
// 6: issue の強調枠 [1567,544,236,96] を追加。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  IssuerCanvas,
  IssuerChoices,
  IssuerCode,
  IssuerDiagram,
  useMotionTime,
} from "./issuer-parts";

export default function IssuerSecondCall({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.5, 0.5, 0.5, 0.5, 0.85, 0.65, 0.5]);
  return (
    <IssuerCanvas>
      <IssuerCode
        time={time}
        lit={[
          { at: -0.3, lines: [10] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [9] },
          { at: beats[3].start, lines: [10] },
          { at: beats[4].start, lines: [4] },
          { at: beats[5].start, lines: [10] },
          { at: beats[6].start, lines: [8] },
        ]}
      />
      <IssuerDiagram
        seat={11}
        change={progress(4, 0.16, 0.72)}
        linkFocus={progress(3) * (1 - progress(4, 0, 0.16))}
        secondResult={progress(5, 0, 0.5)}
        issueFocus={progress(6)}
      />
      <IssuerChoices markC={progress(0)} markA={progress(1)} markB={progress(2)} />
    </IssuerCanvas>
  );
}
