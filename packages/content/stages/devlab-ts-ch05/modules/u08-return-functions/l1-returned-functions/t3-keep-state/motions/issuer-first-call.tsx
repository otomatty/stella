// 文と動きの対応。各文の開始からの秒数で、表示・強調・移動を進めます。
// 0: makeSeatIssuer の呼び出し。点線の枠と nextSeat の箱を出し、最初の値を 10 にします。
// 1: 内側の関数を作る。関数のカードを出し、nextSeat への線を引きます。
// 2: nextSeat とつながったまま返る。点線の枠を 0.25 に薄め、issue と参照の線を出します。
//    関数から nextSeat への線をピンクの枠で囲みます。
// 3: issue の呼び出し。線の強調を消し、関数のカードを一瞬囲み、10 を消してから 11 を出します。
// 4: 一度目の結果。箱の下から結果の列へ 11 の札を移します。
//
// 各文末尾の主要矩形 [x,y,幅,高さ]。表示済みの部品は同じ位置に残ります。
// 0: 点線の枠[206,142,1120,432]、箱[304,276,316,216]、値の領域[328,366,268,102]。
// 1: 関数[844,320,386,128]。
// 2: issue[927,624,220,96]、線の強調枠[624,359,218,50]。点線の枠は不透明度 0.25。
// 3: 強調枠なし。箱の値は 11。
// 4: 結果の列[1436,274,360,330]、結果の札 11[1544,365,144,76]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { IssuerCanvas, IssuerDiagram, useBeatProgress } from "./issuer-parts";

export default function IssuerFirstCall({ beats }: MotionProps) {
  const progress = useBeatProgress(beats);
  const returned = progress(2);
  const callFocus = progress(3, 0, 0.18) * (1 - progress(3, 0.4, 0.7));

  return (
    <IssuerCanvas>
      <IssuerDiagram
        seat={10}
        incomingSeat={11}
        outgoingOpacity={1 - progress(3, 0.25, 0.5)}
        incomingReveal={progress(3, 0.5, 0.85)}
        scopeOpacity={1 - 0.75 * returned}
        boxReveal={progress(0)}
        functionReveal={progress(1)}
        linkDraw={progress(1, 0.18, 0.58)}
        issueReveal={returned}
        issueLinkDraw={progress(2, 0.18, 0.58)}
        linkFocus={returned * (1 - progress(3, 0, 0.18))}
        functionFocus={callFocus}
        resultsReveal={progress(4, 0, 0.3)}
        firstResult={progress(4, 0, 1.05)}
      />
    </IssuerCanvas>
  );
}
