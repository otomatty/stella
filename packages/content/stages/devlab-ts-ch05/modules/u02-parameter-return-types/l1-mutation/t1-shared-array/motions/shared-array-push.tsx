// 文と動きの対応
// 0 「今度は、代入の代わりに push を使います。」コードの札と、二つの札が [5] を指す状態を出す。
// 1 「push は、takenSeats が指す配列の末尾に 12 を足します。」紫の矢印を囲む。箱が横に広がり、12 が右から入る。
// 2 「同じ配列なので、seats から読んでも 12 があります。」青の矢印と箱を囲む。
// 3 「関数が終わっても、配列は seats が指したままです。」takenSeats の札と矢印を 0.2 に薄める。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: コード [580,82,760,100]、seats [240,310,400,112]、
//    takenSeats [1280,310,400,112]、[5] [790,642,340,144]。
// 1: 0 と同じ札、[5, 12] [790,642,494,144]。
// 2: 1 に箱の枠 [782,634,510,160] を追加。
// 3: 2 と同じ。takenSeats の札と矢印は不透明度 0.2。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  ArrayBox,
  Diagram,
  NameCard,
  Pointer,
  PushCode,
  seatsTarget,
  sharedArray,
  takenSeatsTarget,
  useBeatProgress,
} from "./shared-array-parts";

export default function SharedArrayPush({ beats }: MotionProps) {
  const progress = useBeatProgress(beats);
  const opening = progress(0);
  const draw = progress(0, 0.45, 0.15);
  const seatsFocus = progress(2);
  const functionOpacity = 1 - 0.8 * progress(3, 0.6);

  return (
    <Diagram>
      <PushCode show={opening} />
      <Pointer name="seats" target={seatsTarget} draw={draw} highlight={seatsFocus} />
      <Pointer
        name="takenSeats"
        target={takenSeatsTarget}
        draw={draw}
        highlight={progress(1) * (1 - seatsFocus)}
        opacity={functionOpacity}
      />
      <NameCard name="seats" show={opening} />
      <NameCard name="takenSeats" show={opening} opacity={functionOpacity} />
      <ArrayBox
        position={sharedArray}
        value="[5]"
        show={opening}
        highlight={seatsFocus}
        expand={progress(1, 0.55)}
        insert={progress(1, 0.55, 0.4)}
      />
    </Diagram>
  );
}
