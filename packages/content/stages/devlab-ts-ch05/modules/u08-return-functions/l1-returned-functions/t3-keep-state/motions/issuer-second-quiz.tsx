// 文と動きの対応。
// 0: 二度目に返る値を問う。前の場面末尾の図を残し、下に A 10、B 11、C 12 を出します。
//
// 文末尾の主要矩形 [x,y,幅,高さ]。
// 0: 点線の枠[206,142,1120,432]、箱[304,276,316,216]、関数[844,320,386,128]、
//    issue[927,624,220,96]、結果の列[1436,274,360,330]、結果の札 11[1544,365,144,76]。
//    A[274,794,348,120]、B[786,794,348,120]、C[1298,794,348,120]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { IssuerCanvas, IssuerChoices, IssuerDiagram, useBeatProgress } from "./issuer-parts";

export default function IssuerSecondQuiz({ beats }: MotionProps) {
  const progress = useBeatProgress(beats);
  return (
    <IssuerCanvas>
      <IssuerDiagram seat={11} />
      <IssuerChoices reveal={progress(0)} />
    </IssuerCanvas>
  );
}
