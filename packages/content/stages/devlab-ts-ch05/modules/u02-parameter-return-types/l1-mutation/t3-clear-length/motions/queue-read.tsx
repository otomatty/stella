// 文と動きの対応 (左にコード、右に図と表示)。図は queue の札が [7, 15] (length 2) を指す状態から始める。
// 0 「閉館前の一覧には、受付番号が二つあります。」4 行目を明るくし、queue に青の下線。7 と 15 のマスをピンクの枠で囲む。
// 1 「閉館の処理には、その一覧を渡します。」5 行目を明るくする。seatQueue の札と、同じ箱への紫の矢印を出す。
// 2 「閉館の処理が変えたのは、渡された配列の長さです。」2 行目を明るくする。length が 2 から 0 になり、要素が消える。
// 3 「受付が同じ一覧を読むと、番号はありません。」6 行目を明るくする。青の矢印を強調し、表示に [] を出す。
// 4 「その一覧の長さを読むと、結果は 0 です。」7 行目を明るくする。length の欄を強調し、表示に 0 を出す。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,976,327]、1 行 45px)
// 0: queue [1060,250,260,92]、箱 [1250,470,360,130]、マスの枠 [1262,482,166,106]・[1432,482,166,106]。
// 1: 0 に seatQueue [1520,250,340,92] を追加。
// 2: length の欄 [1330,640,200,100] が 0、箱は空。
// 3: 青の矢印をピンクで囲む。表示 [1080,780,760,160] に [] [1280,810,230,100]。
// 4: length の欄をピンクの枠 [1322,632,216,116] で囲む。表示に 0 [1550,810,230,100] を追加。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  ArrayBox,
  blue,
  codeLinesFull,
  codePane,
  Diagram,
  DisplayBox,
  NameCard,
  Pointer,
  queueTarget,
  seatQueueTarget,
  useBeatProgress,
  useSeconds,
} from "./clear-parts";

export default function QueueRead({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  const cellFocus = progress(0, 0.3) * (1 - progress(1, 0.3));
  const vanish = progress(2, 0.6);
  const queueFocus = progress(3, 0.3) * (1 - progress(4, 0.3));
  const lengthFocus = progress(4, 0.3);

  return (
    <Diagram>
      <CodePane
        lines={codeLinesFull}
        {...codePane}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [5] },
          { at: beats[4].start, lines: [6] },
        ]}
        underlines={[{ line: 3, text: "queue", color: blue, from: beats[0].start }]}
      />
      <ArrayBox
        cells={1 - vanish}
        valueMix={progress(2, 0.4, 0.3)}
        cellFocus={cellFocus}
        lengthFocus={lengthFocus}
      />
      <Pointer name="queue" target={queueTarget} draw={1} highlight={queueFocus} />
      <Pointer name="seatQueue" target={seatQueueTarget} draw={progress(1, 0.45, 0.15)} />
      <NameCard name="queue" show={1} />
      <NameCard name="seatQueue" show={progress(1)} />
      <DisplayBox first={progress(3, 0.4)} second={progress(4, 0.4)} />
    </Diagram>
  );
}
