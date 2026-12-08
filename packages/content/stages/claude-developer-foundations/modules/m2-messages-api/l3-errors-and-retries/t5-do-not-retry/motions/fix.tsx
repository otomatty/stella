// 文と動きの対応 (左にコード、右に図。コードの枠は [24,330,976,146]、1 行 45px)
// 0 「返品の判断に必要な写真は、商品全体と破損の箇所の 2 枚です。」1 行目を明るくする。右に写真 12 枚。2 枚にピンクの枠。
// 1 「そこで、送る写真を、この 2 枚に絞ります。」1 行目が書き換わる。残りの 10 枚が薄くなる。
// 2 「リクエスト全体は、6 MB になりました。」2 行目を明るくする。上限の線の手前に、短い棒と「6 MB」の札。
// 3 「この形で送ると、HTTP ステータスは 200 でした。」棒に緑の○と「HTTP 200」の札。
//
// 文末の主な矩形 [x, y, 幅, 高さ]: 写真 [1090,150,4 列 × 3 行]、棒 y=800 (x=1120..)。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Mark, Pill } from "./lib/parts";
import { PhotoGrid } from "./lib/photos";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";
import { SizeBar } from "./lib/size-bar";

const code = ["const photos = allPhotos;", "const request = buildRequest(photos);"];

export default function Fix({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.6, 2.8, 2.4, 3.0]);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
        ]}
        swaps={[{ line: 0, to: "const photos = [front, damage];", at: beats[1].start }]}
        underlines={[{ line: 0, text: "photos", color: colors.blue, from: beats[0].start }]}
      />
      <PhotoGrid
        x={1440}
        y={330}
        size={90}
        gap={16}
        keep={[0, 5]}
        keepAmount={progress(at(0), 1.2, 0.4)}
        fade={progress(at(1), 0.3, 0.6)}
      />
      <SizeBar
        y={800}
        photos={2}
        length={progress(at(2), 0.3, 0.8)}
        split={1}
        label="6 MB"
        labelAmount={progress(at(2), 0.6, 0.4)}
      />
      <Mark x={1330} y={800} kind="ok" amount={progress(at(3), 0.3, 0.4)} size={34} />
      <Pill
        x={1440}
        y={940}
        text="HTTP 200"
        font={34}
        fill={colors.ink}
        color="white"
        mono
        amount={progress(at(3), 0.4, 0.4)}
      />
    </Stage>
  );
}
