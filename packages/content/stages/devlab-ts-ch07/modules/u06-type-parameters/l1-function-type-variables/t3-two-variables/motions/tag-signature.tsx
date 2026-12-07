// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、本と札を組にする関数は tag です。」2 行目を明るくする。図に箱「tag」を出す。
// 1 「型変数は、A と B の二つ書きます。」2 行目の <A, B> の A と B に紫の下線。図に紫の札 (A =  B = ) が出る。
// 2 「item の型は A、label の型は B です。」2 行目の item: A の A と label: B の B に紫の下線。
//   図に入口の矢印、「item」「label」の名前、紫の A・B の欄を出す。
// 3 「戻り値は、A と B を並べたタプルです。」2 行目の [A, B] の A と B に紫の下線。
//   図に出口の矢印、「戻り値」、紫の A・B が並ぶタプルの枠を出す。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,282,976,371]、1 行 45px)
// 0: 箱 [1290,430,240,300]、「tag」 [1360,555,100,50]。
// 1: 0 に札 [1200,230,560,110] (A [1220,253,64,64]、B [1490,253,64,64])。
// 2: 1 に入口の矢印 [1060,450,220,40]・[1060,650,220,40]、「item」 [1110,385,100,40]、「label」 [1100,610,120,40]、
//    A の欄 [1090,505,140,56]、B の欄 [1090,705,140,56]。
// 3: 2 に出口の矢印 [1540,560,60,40]、「戻り値」 [1700,450,130,40]、タプル [1630,525,270,110]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { easeOut, useBeatProgress, useSeconds, violet } from "./pair-parts";
import { idleState, TagDiagram, tagLines } from "./tag-diagram";

export default function TagSignature({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats, [2.4, 1.8, 2.6, 2.4]);
  const state = {
    ...idleState,
    box: easeOut(progress(0, 0.3, 0.4)),
    card: easeOut(progress(1, 0.5, 0.4)),
    inlet: easeOut(progress(2, 0.5, 0.5)),
    outlet: easeOut(progress(3, 0.5, 0.5)),
  };

  return (
    <TagDiagram state={state}>
      <CodePane
        lines={tagLines}
        x={24}
        y={282}
        width={976}
        fontSize={30}
        time={time}
        lit={[{ at: beats[0].start, lines: [1] }]}
        underlines={[
          { line: 1, text: "A", nth: 1, color: violet, from: beats[1].start },
          { line: 1, text: "B", nth: 1, color: violet, from: beats[1].start },
          { line: 1, text: "A", nth: 2, color: violet, from: beats[2].start },
          { line: 1, text: "B", nth: 2, color: violet, from: beats[2].start },
          { line: 1, text: "A", nth: 3, color: violet, from: beats[3].start },
          { line: 1, text: "B", nth: 3, color: violet, from: beats[3].start },
        ]}
      />
    </TagDiagram>
  );
}
