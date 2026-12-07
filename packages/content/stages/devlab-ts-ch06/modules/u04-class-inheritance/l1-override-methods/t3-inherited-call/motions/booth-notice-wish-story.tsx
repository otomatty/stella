// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「ブースの利用時間は、同じ形の文で案内します。」左に札 (青の見出し「通常のブース」、案内文「60 分まで」) が出る。
// 1 「静かなブースは、上限が 30 分です。」右に札 (紫の見出し「静かなブース」、案内文「□ 分まで」。数字の所は破線の空欄) が出る。
// 2 「案内文の組み立ては、親のクラスに一度だけ書きたいと思います。」2 枚の「分まで」を 1 本のピンクの線でつなぐ。
// 3 「子の上限を案内に入れるには、どう書けばよいでしょうか。」右の札の空欄をピンクの枠で囲み、右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 左の札 [480,475,460,170]、見出し [504,491,220,48]、「60」 [504,545,140,80]、「分まで」 [660,545,192,80]。
// 1: 0 に右の札 [1060,475,460,170]、見出し [1084,491,220,48]、破線の空欄 [1132,549,72,72]、「分まで」 [1240,545,192,80]。
// 2: 1 にピンクの線 ([660,636] から [1432,636])。
// 3: 2 に空欄の枠 [1141,541,88,88]、「?」 [1700,330,200,240]。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Img } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";

const blue = "#2563EB";
const violet = "#8330C7";
const pink = "#E62F9A";
const ink = "#0E0E10";
const japanese = "Noto Sans JP";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = (p: number) => 1 - (1 - p) ** 3;

type Rect = { x: number; y: number; width: number; height: number };
const position = ({ x, y, width, height }: Rect) =>
  ({ position: "absolute", left: x, top: y, width, height }) as const;
const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;
const pop = (p: number) => ({
  opacity: Math.min(1, p * 1.5),
  transform: `scale(${0.94 + 0.06 * Math.min(1, p)})`,
});

const cardY = 475;
const cardSize = { width: 460, height: 170 };
const leftX = 480;
const rightX = 1060;

function NoticeCard({
  x,
  color,
  name,
  slot,
  p,
}: {
  x: number;
  color: string;
  name: string;
  slot: "60" | "blank";
  p: number;
}) {
  return (
    <div
      style={{
        ...position({ x, y: cardY, ...cardSize }),
        ...pop(p),
        boxSizing: "border-box",
        borderRadius: 14,
        background: "#fff",
        border: "3px solid #9A9AA4",
      }}
    >
      <div
        style={{
          ...position({ x: 21, y: 13, width: 220, height: 48 }),
          ...center,
          borderRadius: 8,
          background: color,
          color: "#fff",
          fontFamily: japanese,
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        {name}
      </div>
      {slot === "60" ? (
        <div
          style={{
            ...position({ x: 21, y: 70, width: 140, height: 80 }),
            ...center,
            justifyItems: "end",
            color: ink,
            fontFamily: japanese,
            fontSize: 64,
            fontWeight: 700,
          }}
        >
          60
        </div>
      ) : (
        <div
          style={{
            ...position({ x: 89, y: 74, width: 72, height: 72 }),
            boxSizing: "border-box",
            borderRadius: 10,
            border: "4px dashed #9A9AA4",
          }}
        />
      )}
      <div
        style={{
          ...position({ x: 177, y: 70, width: 192, height: 80 }),
          ...center,
          justifyItems: "start",
          color: ink,
          fontFamily: japanese,
          fontSize: 64,
          fontWeight: 700,
        }}
      >
        分まで
      </div>
    </div>
  );
}

export default function BoothNoticeWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 1.5, 1.5, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const left = easeOut(progress(0, 0, 0.5));
  const right = easeOut(progress(1, 0, 0.5));
  const line = progress(2, 0.2, 0.9);
  const frameIn = progress(3, 0.2, 0.4);
  const question = easeOut(progress(3, 0.3, 0.4));

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <NoticeCard x={leftX} color={blue} name="通常のブース" slot="60" p={left} />
      <NoticeCard x={rightX} color={violet} name="静かなブース" slot="blank" p={right} />
      <div
        style={{
          ...position({ x: 660, y: 636, width: Math.max(0.001, 772 * line), height: 6 }),
          borderRadius: 3,
          background: pink,
        }}
      />
      <div
        style={{
          ...position({ x: 1141, y: 541, width: 88, height: 88 }),
          boxSizing: "border-box",
          border: `4px solid ${pink}`,
          borderRadius: 14,
          opacity: frameIn,
        }}
      />
      <div
        style={{
          ...position({ x: 1700, y: 330, width: 200, height: 240 }),
          ...center,
          color: pink,
          fontFamily: japanese,
          fontSize: 220,
          fontWeight: 700,
          ...pop(question),
        }}
      >
        ?
      </div>
    </div>
  );
}
