// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、トレーは配列 slipCodes です。」2 行目を明るくし、slipCodes に青の下線。
//   図に青の札 slipCodes と配列の枠、マス "R4"・"R2"・"R7" が出る。
// 1 「添字は 0 から数えます。」2 行目のまま。マスの上に添字 0・1・2 が出る。
// 2 「二番目の添字は 1 なので、最初の引数は 1 です。」4 行目を明るくし、1 つ目の 1 にピンクの下線。
//   添字 1 をピンクにし、マス "R2" をピンクの枠で囲む。
// 3 「外すのは 1 件なので、次の引数も 1 です。」4 行目のまま、2 つ目の 1 にピンクの下線。図は変えない。
// (term の文は部品の beats に入らない)
// 4 「splice が返す配列には、R2 が入ります。」4 行目のまま、removed に紫の下線。
//   紫の札 removed と空の配列の枠が出て、マス "R2" が青の配列から紫の配列へ移る。青の配列は "R4"・"R7" に詰まる (添字 2 は消える)。
// 5 「その配列の添字 0 を読むと、R2 を返せます。」5 行目を明るくし、removed[0] に紫の下線。
//   紫の見出し「戻り値」と戻り値のマスが出て、マス "R2" が入る。
// 6 「元の配列には R4 と R7 が残ります。」2 行目を明るくする。青の配列の枠をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,371]、1 行 45px)
// 0: 青の札 [1030,330,250,70]、配列の枠 [1310,300,560,130]、マス [1360,320,140,90]・[1520,320,140,90]・[1680,320,140,90]。
// 1: 0 に 添字 0・1・2 (各マスの中心の上、y 262)。
// 2: 1 に ピンクの枠 [1512,312,156,106]。
// 4: 紫の札 [1030,510,250,70]、紫の配列の枠 [1310,480,560,130]、マス "R2" が [1360,500,140,90] へ移り、"R7" が [1520,320,140,90] へ詰める。
// 5: 紫の見出し [1030,705,250,70]、戻り値のマスの枠 [1310,670,290,140]、マス "R2" [1360,695,140,90]。
// 6: 青の配列の枠をピンクの枠 [1298,288,584,154] で囲む。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  ArrayFrame,
  blue,
  blueBox,
  blueCellY,
  Cell,
  cellSize,
  codeLines,
  codePane,
  Diagram,
  easeInOut,
  IndexLabel,
  NameTag,
  pink,
  returnCell,
  ReturnFrame,
  slotX,
  useBeatProgress,
  useSeconds,
  violet,
  violetBox,
  violetCellY,
} from "./slips-parts";

export default function SlipsSpliceOne({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  const opening = progress(0);
  const indexes = progress(1, 0.3, 0.2);
  const hot = progress(2, 0.3, 0.2);
  const violetIn = progress(4);
  const move = easeInOut(progress(4, 0.5, 0.3));
  const slide = easeInOut(progress(4, 0.4, 0.8));
  const returned = progress(5);
  const returnCellShow = progress(5, 0.45, 0.4);
  const focus = progress(6, 0.45, 0.2);
  const hotOut = 1 - progress(4, 0.2, 0);

  const r2x = slotX[1] + (slotX[0] - slotX[1]) * move;
  const r2y = blueCellY + (violetCellY - blueCellY) * move;
  const r7x = slotX[2] + (slotX[1] - slotX[2]) * slide;

  return (
    <Diagram>
      <CodePane
        lines={codeLines}
        {...codePane}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[2].start, lines: [3] },
          { at: beats[5].start, lines: [4] },
          { at: beats[6].start, lines: [1] },
        ]}
        underlines={[
          { line: 1, text: "slipCodes", color: blue, from: beats[0].start, to: beats[2].start },
          { line: 3, text: "1", color: pink, from: beats[2].start, to: beats[3].start },
          { line: 3, text: "1", nth: 2, color: pink, from: beats[3].start, to: beats[4].start },
          { line: 3, text: "removed", color: violet, from: beats[4].start, to: beats[5].start },
          { line: 4, text: "removed[0]", color: violet, from: beats[5].start, to: beats[6].start },
        ]}
      />
      <NameTag x={1030} y={330} width={250} color={blue} label="slipCodes" isMono show={opening} />
      <ArrayFrame box={blueBox} show={opening} focus={focus} />
      <IndexLabel slot={0} label="0" opacity={indexes} hot={0} />
      <IndexLabel slot={1} label="1" opacity={indexes} hot={hot * hotOut} />
      <IndexLabel slot={2} label="2" opacity={indexes * (1 - slide)} hot={0} />
      <rect
        x={slotX[1] - 8}
        y={blueCellY - 8}
        width={cellSize.width + 16}
        height={cellSize.height + 16}
        rx={20}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={hot * hotOut}
      />
      <NameTag x={1030} y={510} width={250} color={violet} label="removed" isMono show={violetIn} />
      <ArrayFrame box={violetBox} show={violetIn} />
      <NameTag
        x={1030}
        y={705}
        width={250}
        color={violet}
        label="戻り値"
        isMono={false}
        show={returned}
      />
      <ReturnFrame show={returned} />
      <Cell x={slotX[0]} y={blueCellY} opacity={opening} label="R4" />
      <Cell x={r2x} y={r2y} opacity={opening} label="R2" />
      <Cell x={r7x} y={blueCellY} opacity={opening} label="R7" />
      <Cell x={returnCell.x} y={returnCell.y} opacity={returnCellShow} label="R2" />
    </Diagram>
  );
}
