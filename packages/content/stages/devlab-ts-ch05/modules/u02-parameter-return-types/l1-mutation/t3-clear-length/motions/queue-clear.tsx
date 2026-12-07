// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、待ち一覧は配列 queue です。」4 行目を明るくし、queue に青の下線を引く。
//   図に queue の札、配列の箱 [7, 15]、青の矢印を出す。length の欄はまだ出さない。
// 1 「この配列の長さは 2 です。」4 行目のまま。箱の下に length の欄 (値 2) を出す。
// 2 「閉館の処理に queue を渡します。」5 行目を明るくし、その queue に青の下線を引く (4 行目の下線は消す)。
//   図に seatQueue の札を出す (矢印はまだ無い)。
// 3 「seatQueue も同じ配列を指します。」1 行目を明るくし、seatQueue に紫の下線を引く。
//   紫の矢印が同じ箱に届く。
// 4 「配列の length に 0 を代入します。」2 行目を明るくする。length の欄をピンクの枠で囲み、2 から 0 に替える。
// 5 「新しい長さから外れるので、全要素が消えます。」2 行目のまま。7 と 15 のマスが消えて箱が空になる。
//   矢印は 2 本とも残る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,976,237]、1 行 45px)
// 0: queue [1060,250,260,92]、箱 [1250,470,360,130]。
// 1: 0 に length の欄 [1330,640,200,100]。
// 2: 1 に seatQueue [1520,250,340,92]。
// 3: 2 に紫の矢印 (seatQueue から箱の上 [1530,460] へ)。
// 4: length の欄をピンクの枠 [1322,632,216,116] で囲み、値は 0。
// 5: 箱が空 (マスは消え、[] が出る)。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  ArrayBox,
  blue,
  codeLines,
  codePane,
  Diagram,
  NameCard,
  Pointer,
  queueTarget,
  seatQueueTarget,
  useBeatProgress,
  useSeconds,
  violet,
} from "./clear-parts";

export default function QueueClear({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  const opening = progress(0);
  const lengthShow = progress(1);
  const call = progress(2);
  const frame = progress(4, 0.3);
  const change = progress(4, 0.4, 0.3);
  const vanish = progress(5, 0.6);

  return (
    <Diagram>
      <CodePane
        lines={codeLines}
        {...codePane}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[2].start, lines: [4] },
          { at: beats[3].start, lines: [0] },
          { at: beats[4].start, lines: [1] },
        ]}
        underlines={[
          { line: 3, text: "queue", color: blue, from: beats[0].start, to: beats[2].start },
          { line: 4, text: "queue", color: blue, from: beats[2].start },
          { line: 0, text: "seatQueue", color: violet, from: beats[3].start },
        ]}
      />
      <g opacity={opening}>
        <ArrayBox
          cells={1 - vanish}
          valueMix={change}
          lengthShow={lengthShow}
          lengthFrame={frame * (1 - progress(5, 0.3))}
        />
      </g>
      <Pointer name="queue" target={queueTarget} draw={progress(0, 0.45, 0.15)} />
      <Pointer name="seatQueue" target={seatQueueTarget} draw={progress(3, 0.2, 0.3)} />
      <NameCard name="queue" show={opening} />
      <NameCard name="seatQueue" show={call} />
    </Diagram>
  );
}
