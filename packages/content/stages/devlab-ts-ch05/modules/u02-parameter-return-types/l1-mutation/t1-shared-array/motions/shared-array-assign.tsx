// 文と動きの対応
// 0 「seats という名前は、配列を指しています。」seats の札・[5]・青の矢印を出す。
// 1 「関数を呼ぶと、takenSeats も同じ配列を指します。」札を足し、同じ箱へ紫の矢印を引く。
// 2 「配列はコピーされず、二つの名前で共有されます。」箱を囲み、下に「配列は 1 つ」を出す。
// 3 「代入すると、takenSeats だけが新しい配列を指します。」囲みと文を消し、紫の矢印の先を新しい箱へ動かす。
// 4 「seats が指す配列は、5 のままです。」青の矢印と [5] を囲む。
// 5 「関数が終わっても、新しい配列は受付に渡りません。」右の札・矢印・[12] を 0.2 に薄める。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: seats [240,310,400,112]、[5] [790,642,340,144]。
// 1: 0 に takenSeats [1280,310,400,112] を追加。
// 2: 1 に枠 [782,634,356,160] と注記の領域 [770,820,380,60] を追加。
// 3: 1 に [12] [1310,710,340,144] を追加。
// 4: 3 に [5] の枠 [782,634,356,160] を追加。
// 5: 4 と同じ。takenSeats と [12] は不透明度 0.2。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  appear,
  ArrayBox,
  Diagram,
  NameCard,
  newArray,
  newArrayTarget,
  Pointer,
  seatsTarget,
  sharedArray,
  takenSeatsTarget,
  useBeatProgress,
} from "./shared-array-parts";

export default function SharedArrayAssign({ beats }: MotionProps) {
  const progress = useBeatProgress(beats);
  const opening = progress(0);
  const call = progress(1);
  const reassign = progress(3, 0.72, 0.22);
  const sharedFocus = progress(2) * (1 - progress(3, 0.22));
  const seatsFocus = progress(4);
  const functionOpacity = 1 - 0.8 * progress(5, 0.6);
  // 矢印の先をいったん上げ、元の箱の右端を通り越してから新しい箱へ下ろす。
  const reassignedTarget = {
    x: takenSeatsTarget.x + (newArrayTarget.x - takenSeatsTarget.x) * reassign,
    y:
      takenSeatsTarget.y +
      (newArrayTarget.y - takenSeatsTarget.y) * reassign -
      95 * Math.sin(Math.PI * reassign),
  };

  return (
    <Diagram>
      <Pointer
        name="seats"
        target={seatsTarget}
        draw={progress(0, 0.45, 0.15)}
        highlight={seatsFocus}
      />
      <Pointer
        name="takenSeats"
        target={reassignedTarget}
        draw={progress(1, 0.45, 0.15)}
        opacity={functionOpacity}
      />
      <NameCard name="seats" show={opening} />
      <NameCard name="takenSeats" show={call} opacity={functionOpacity} />
      <ArrayBox
        position={sharedArray}
        value="[5]"
        show={opening}
        highlight={sharedFocus + seatsFocus}
      />
      <ArrayBox position={newArray} value="[12]" show={progress(3)} opacity={functionOpacity} />
      <text
        x={960}
        y={850}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={40}
        opacity={sharedFocus}
        transform={appear(960, 850, progress(2))}
      >
        配列は 1 つ
      </text>
    </Diagram>
  );
}
