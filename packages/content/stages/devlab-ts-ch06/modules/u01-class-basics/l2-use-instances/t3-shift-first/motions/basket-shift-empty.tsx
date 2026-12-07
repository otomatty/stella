// 文と動きの対応 (左にコード、右に図。図は basket-shift-first の終わりの状態から始める。
// 配列は空、戻り値のマスは空に戻す)
// 0 「二回目の takeNext も、同じ配列に shift を使います。」10 行目を明るくする。空の配列の枠をピンクで強調。
// 1 「空の配列では、shift は undefined を返します。」4 行目を明るくする。戻り値のマスに undefined。
// 2 「そのため、戻り値の型に undefined も書きます。」3 行目を明るくし、string | undefined に紫の下線。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 0: 青の札 [1030,330,250,70]、空の配列の枠 [1310,300,560,130] とピンクの枠 [1298,288,584,154]、
//    紫の札 [1030,595,250,70]、空の戻り値のマス [1310,560,290,140]。
// 1: 0 に undefined [1355,605,200,40]。
// 2: 1 のまま。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  ArrayFrame,
  blue,
  codeLinesSecond,
  codePane,
  Diagram,
  NameTag,
  ReturnFrame,
  UndefinedText,
  useBeatProgress,
  useSeconds,
  violet,
} from "./basket-parts";

export default function BasketShiftEmpty({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  const focus = progress(0, 0.3);
  const result = progress(1, 0.3, 0.2);

  return (
    <Diagram>
      <CodePane
        lines={codeLinesSecond}
        {...codePane}
        time={time}
        lit={[
          { at: beats[0].start, lines: [9] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [2] },
        ]}
        underlines={[{ line: 2, text: "string | undefined", color: violet, from: beats[2].start }]}
      />
      <NameTag x={1030} y={330} width={250} color={blue} label="shelfCodes" isMono show={1} />
      <NameTag x={1030} y={595} width={250} color={violet} label="戻り値" isMono={false} show={1} />
      <ArrayFrame show={1} focus={focus} />
      <ReturnFrame show={1} />
      <UndefinedText show={result} />
    </Diagram>
  );
}
