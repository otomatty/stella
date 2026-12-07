// 文と動きの対応 (左にコード、右に図)。図は seats・takenSeats の二つの札が [5] を指す状態から始める。
// 0 「代入の行を、push に書き換えます。」2 行目 `takenSeats = [12];` が `takenSeats.push(12);` に入れ替わる。
// 1 「push は、takenSeats が指す配列の末尾に 12 を足します。」2 行目を明るくし、紫の下線を引く。
//   紫の矢印を囲み、箱が [5] から [5, 12] へ横に広がる (12 が右から入る)。
// 2 「同じ配列なので、seats から読んでも 12 があります。」4 行目を明るくし、seats に青の下線。
//   図の青の矢印と箱をピンクの枠で囲む。
// 3 「関数が終わっても、配列は seats が指したままです。」takenSeats の札と矢印を 0.2 に薄める。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,340,976,281]、1 行 45px)
// 0: seats [1060,290,260,92]、takenSeats [1520,290,340,92]、[5] [1230,560,300,130]。
// 1: 0 と同じ札、[5, 12] [1230,560,454,130]。
// 2: 1 に箱の枠 [1222,552,470,146] を追加。
// 3: 2 と同じ。takenSeats の札と矢印は不透明度 0.2。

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
  seatsTarget,
  sharedArray,
  takenSeatsTarget,
  useBeatProgress,
  useSeconds,
  violet,
} from "./shared-array-parts";

const pushLine = "  takenSeats.push(12);";

export default function SharedArrayPush({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  const seatsFocus = progress(2);
  const functionOpacity = 1 - 0.8 * progress(3, 0.6);
  // 書き換えは文の始まりから少し置いて、読み上げに合わせる。
  const swapAt = beats[0].start + 0.4;

  return (
    <Diagram>
      <CodePane
        lines={codeLines}
        {...codePane}
        time={time}
        swaps={[{ line: 1, to: pushLine, at: swapAt }]}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [3] },
        ]}
        underlines={[
          { line: 1, text: "takenSeats", color: violet, from: beats[1].start },
          { line: 3, text: "seats", color: blue, from: beats[2].start },
        ]}
      />
      <Pointer name="seats" target={seatsTarget} draw={1} highlight={seatsFocus} />
      <Pointer
        name="takenSeats"
        target={takenSeatsTarget}
        draw={1}
        highlight={progress(1) * (1 - seatsFocus)}
        opacity={functionOpacity}
      />
      <NameCard name="seats" show={1} />
      <NameCard name="takenSeats" show={1} opacity={functionOpacity} />
      <ArrayBox
        position={sharedArray}
        value="[5]"
        show={1}
        highlight={seatsFocus}
        expand={progress(1, 0.55)}
        insert={progress(1, 0.55, 0.4)}
      />
    </Diagram>
  );
}
