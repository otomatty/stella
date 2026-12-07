// 文と動きの対応 (左にコード、右に図)
// 0 「この呼び出しで、canUse は何回呼ばれるでしょうか。」コードは全行を明るく表示する。
//    seats の 3 箱と canUse の札を出し、続けて選択肢を出す。考える間は同じ配置を保つ。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: コード [24,317,976,326]、席 [1075,286,200,132]・[1360,286,200,132]・[1645,286,200,132]、
//    canUse [1196,472,244,96]、選択肢 [1063,694,224,92]・[1348,694,224,92]・[1633,694,224,92]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CanUseCard,
  canUseStart,
  Choices,
  codeLines,
  codePane,
  Diagram,
  Seats,
  useBeatProgress,
} from "./stop-early-parts";

export default function StopEarlyQuiz({ beats }: MotionProps) {
  const { time, progress } = useBeatProgress(beats);
  const opening = progress(0, 0, 0.38);

  return (
    <Diagram code={<CodePane lines={codeLines} {...codePane} time={time} />}>
      <Seats show={opening} />
      <CanUseCard {...canUseStart} show={opening} />
      <Choices show={progress(0, 0.48, 0.85)} />
    </Diagram>
  );
}
