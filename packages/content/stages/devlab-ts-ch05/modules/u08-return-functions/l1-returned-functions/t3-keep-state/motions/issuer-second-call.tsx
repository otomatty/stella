// 文と動きの対応。問題の場面末尾の図と選択肢から始めます。
// 0: 正解を伝える。C に緑のチェックを出します。
// 1: A は初期値。A に赤いバツを出します。
// 2: B は一度目の結果。B に赤いバツを出し、結果の札 11 を一瞬囲みます。
// 3: C の理由をたどる。関数から nextSeat への線を囲みます。箱の値は 11 のままです。
// 4: 一つ進める。線の強調を消し、11 を消してから 12 を出します。
// 5: 二度目の結果。箱の下から結果の列へ 12 の札を移し、11 の下に並べます。
//
// 各文末尾の主要矩形 [x,y,幅,高さ]。
// 0〜5共通: 点線の枠[206,142,1120,432]、箱[304,276,316,216]、関数[844,320,386,128]、
//    issue[927,624,220,96]、結果の列[1436,274,360,330]、結果の札 11[1544,365,144,76]。
//    A[274,794,348,120]、B[786,794,348,120]、C[1298,794,348,120]。
// 0〜2: 箱の値は 11。C、A、B の順で各カードに印が残ります。
// 3: 線の強調枠[624,359,218,50]。箱の値は 11。
// 4: 強調枠なし。箱の値は 12。
// 5: 結果の札 12[1544,503,144,76] が加わります。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { IssuerCanvas, IssuerChoices, IssuerDiagram, useBeatProgress } from "./issuer-parts";

export default function IssuerSecondCall({ beats }: MotionProps) {
  const progress = useBeatProgress(beats);
  const firstResultFocus = progress(2, 0, 0.2) * (1 - progress(2, 0.55, 0.9));

  return (
    <IssuerCanvas>
      <IssuerDiagram
        seat={11}
        incomingSeat={12}
        outgoingOpacity={1 - progress(4, 0.12, 0.36)}
        incomingReveal={progress(4, 0.36, 0.7)}
        linkFocus={progress(3) * (1 - progress(4, 0, 0.22))}
        firstResultFocus={firstResultFocus}
        secondResult={progress(5, 0, 0.95)}
      />
      <IssuerChoices markC={progress(0)} markA={progress(1)} markB={progress(2)} />
    </IssuerCanvas>
  );
}
