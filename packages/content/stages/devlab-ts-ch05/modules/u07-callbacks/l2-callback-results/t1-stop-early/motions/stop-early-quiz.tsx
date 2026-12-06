// 0: 「この呼び出しで、canUse は何回呼ばれるでしょうか。」
//    3 枚の席と、canUse・seatNo === 8 の 2 行の札を出したあと、選択肢を出します。
//    考える間は同じ配置を保ちます。
// 文末の主要矩形[x, y, 幅, 高さ]。席は[410,256,220,148]・[710,256,220,148]・
// [1010,256,220,148]、canUse は[38,264,328,132]、seats の文字は中心[820,451]。
// 選択肢は[398,760,244,110]・[698,760,244,110]・[998,760,244,110]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CanUseCard,
  canUseStart,
  Choices,
  Diagram,
  Seats,
  useBeatProgress,
} from "./stop-early-parts";

export default function StopEarlyQuiz({ beats }: MotionProps) {
  const progress = useBeatProgress(beats);
  const opening = progress(0, 0, 0.38);

  return (
    <Diagram>
      <Seats show={opening} />
      <CanUseCard x={canUseStart.x} y={canUseStart.y} show={opening} />
      <Choices show={progress(0, 0.48, 0.85)} />
    </Diagram>
  );
}
