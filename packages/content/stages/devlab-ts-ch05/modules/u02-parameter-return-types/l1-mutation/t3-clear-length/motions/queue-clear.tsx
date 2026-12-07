// 文と動きの対応 (左にコード、右に図)
// 0 「閉館の処理に queue を渡します。」5 行目を明るくし、queue に青の下線を引く。
//   図に queue の札、配列の箱 [7, 15] (length 2)、青の矢印を出す。
// 1 「seatQueue も同じ配列を指します。」1 行目を明るくし、seatQueue に紫の下線を引く。
//   図に seatQueue の札と、同じ箱への紫の矢印を出す。
// 2 「配列の length に 0 を代入します。」2 行目を明るくする。length の欄をピンクの枠で囲み、2 から 0 に替える。
// 3 「新しい長さから外れるので、全要素が消えます。」2 行目のまま。7 と 15 のマスが消えて箱が空になる。
//   矢印は 2 本とも残る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,976,237]、1 行 45px)
// 0: queue [1060,250,260,92]、箱 [1250,470,360,130]、length の欄 [1330,640,200,100]。
// 1: 0 に seatQueue [1520,250,340,92] を追加。
// 2: length の欄をピンクの枠 [1322,632,216,116] で囲み、値は 0。
// 3: 箱が空 (マスは消え、[] が出る)。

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
  const call = progress(1);
  const frame = progress(2, 0.3);
  const change = progress(2, 0.4, 0.3);
  const vanish = progress(3, 0.6);

  return (
    <Diagram>
      <CodePane
        lines={codeLines}
        {...codePane}
        time={time}
        lit={[
          { at: beats[0].start, lines: [4] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
        ]}
        underlines={[
          { line: 4, text: "queue", color: blue, from: beats[0].start },
          { line: 0, text: "seatQueue", color: violet, from: beats[1].start },
        ]}
      />
      <g opacity={opening}>
        <ArrayBox
          cells={1 - vanish}
          valueMix={change}
          lengthFrame={frame * (1 - progress(3, 0.3))}
        />
      </g>
      <Pointer name="queue" target={queueTarget} draw={progress(0, 0.45, 0.15)} />
      <Pointer name="seatQueue" target={seatQueueTarget} draw={progress(1, 0.45, 0.15)} />
      <NameCard name="queue" show={opening} />
      <NameCard name="seatQueue" show={call} />
    </Diagram>
  );
}
