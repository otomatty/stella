// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、かごの番号は配列 shelfCodes です。」2 行目を明るくし、shelfCodes に青の下線。
//   図に青の札 shelfCodes、空の配列の枠、紫の札「戻り値」と空の戻り値のマスを出す。
// 1 「push で、棚番号 B2 を入れてあります。」8 行目を明るくする。配列の枠にマス "B2" が入る。
// 2 「takeNext は、shift で配列の先頭を取り除きます。」4 行目を明るくし、shift() にピンクの下線。
//   マス "B2" が配列の枠から上へ抜け出して止まる。
// 3 「取り除いた B2 が、戻り値になります。」4 行目のまま、return に紫の下線。マス "B2" が戻り値のマスへ入る。
// (term の文は部品の beats に入らない)
// 4 「かごの配列は、空になりました。」9 行目を明るくする。空の配列の枠をピンクの枠で強調。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,407]、1 行 39px)
// 0: 青の札 [1030,330,250,70]、配列の枠 [1310,300,560,130]、紫の札 [1030,595,250,70]、戻り値のマス [1310,560,290,140]。
// 1: 0 に マス "B2" [1360,320,170,90]。
// 2: マス "B2" が [1360,180,170,90] へ上がる。
// 3: マス "B2" が [1360,585,170,90] (戻り値のマスの中) へ入る。
// 4: 配列の枠をピンクの枠 [1298,288,584,154] で囲む。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  ArrayFrame,
  blue,
  Cell,
  cellInArray,
  cellInReturn,
  cellOut,
  codeLinesFirst,
  codePane,
  Diagram,
  NameTag,
  pink,
  ReturnFrame,
  useBeatProgress,
  useSeconds,
  violet,
} from "./basket-parts";

export default function BasketShiftFirst({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  const opening = progress(0);
  const enter = progress(1, 0.3);
  const exit = progress(2, 0.3, 0.6);
  const toReturn = progress(3, 0.3, 0.6);
  const focus = progress(4, 0.3);
  const cellY =
    cellInArray.y + (cellOut.y - cellInArray.y) * exit + (cellInReturn.y - cellOut.y) * toReturn;

  return (
    <Diagram>
      <CodePane
        lines={codeLinesFirst}
        {...codePane}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [7] },
          { at: beats[2].start, lines: [3] },
          { at: beats[4].start, lines: [8] },
        ]}
        underlines={[
          { line: 1, text: "shelfCodes", color: blue, from: beats[0].start },
          { line: 3, text: "shift()", color: pink, from: beats[2].start, to: beats[3].start },
          { line: 3, text: "return", color: violet, from: beats[3].start },
        ]}
      />
      <NameTag x={1030} y={330} width={250} color={blue} label="shelfCodes" isMono show={opening} />
      <NameTag
        x={1030}
        y={595}
        width={250}
        color={violet}
        label="戻り値"
        isMono={false}
        show={opening}
      />
      <ArrayFrame show={opening} focus={focus} />
      <ReturnFrame show={opening} />
      <Cell x={cellInArray.x} y={cellY} opacity={enter} label="B2" />
    </Diagram>
  );
}
