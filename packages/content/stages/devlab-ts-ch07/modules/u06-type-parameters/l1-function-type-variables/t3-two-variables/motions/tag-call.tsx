// 文と動きの対応 (左にコード、右に図)。図は tag-signature の終わりの状態から始める。
// 0 「本の変数 book と、札の文字を、tag に渡します。」6 行目を明るくし、book に青の下線、「貸出中」に濃い灰色の下線。
//   図の入口の左に、青の「book」と灰色の「貸出中」の札が出る。
// 1 「本を渡すと、A は Book になります。」青の「book」の札が入口から箱へ入って消え、
//   札の欄と入口の A の欄が青の Book に替わる。
// 2 「札の文字を渡すと、B は string になります。」「貸出中」の札が入口から箱へ入って消え、
//   札の欄と入口の B の欄が灰色の string に替わる。
// 3 「戻り値は、Book と string を並べたタプルになります。」タプルの A・B の欄が Book・string に替わり、ピンクの枠で囲む。
// 4 「title も、札の文字も、それぞれ読めます。」7・8 行目を明るくする。タプルの枠は残る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,282,976,371]、1 行 45px)
// 0: 「book」の札 [1010,442,130,56]、「貸出中」の札 [1010,642,150,56]。
// 1: 札の欄 [1330,253,130,64] と入口の欄 [1090,505,140,56] が Book (青)。「book」の札は箱へ入って消える。
// 2: 札の欄 [1600,253,130,64] と入口の欄 [1090,705,140,56] が string (灰色)。「貸出中」の札は箱へ入って消える。
// 3: タプルの欄 [1640,548,120,64]・[1770,548,120,64] が Book・string。枠 [1616,511,298,138]。
// 4: 3 と同じ。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blue, darkGrey, easeInOut, easeOut, useBeatProgress, useSeconds } from "./pair-parts";
import { TagDiagram, tagLines } from "./tag-diagram";

export default function TagCall({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats, [3.2, 2.2, 2.6, 3.4, 3.0]);
  const state = {
    box: 1,
    card: 1,
    inlet: 1,
    outlet: 1,
    fillA: easeOut(progress(1, 0.9, 0.3)),
    fillB: easeOut(progress(2, 0.9, 0.3)),
    outFill: easeOut(progress(3, 0.2, 0.4)),
    valuesIn: easeOut(progress(0, 0.8, 0.4)),
    travelBook: easeInOut(progress(1, 0.1, 0.8)),
    travelLabel: easeInOut(progress(2, 0.1, 0.8)),
    frame: easeOut(progress(3, 0.7, 0.3)),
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
        lit={[
          { at: beats[0].start, lines: [5] },
          { at: beats[4].start, lines: [6, 7] },
        ]}
        underlines={[
          { line: 5, text: "book", color: blue, from: beats[0].start },
          { line: 5, text: "貸出中", color: darkGrey, from: beats[0].start },
        ]}
      />
    </TagDiagram>
  );
}
