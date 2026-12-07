// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の机に、連絡先の用紙があります。」用紙が出る。氏名の枠に「山田」が入っている。
// 1 「メールと電話は、空いています。」メールと電話の枠が破線になり、「空き」の札が出る。
// 2 「空いている項目に「なし」と入れて、全項目がそろった連絡先にしたいと思います。」
//   二つの枠に青い「なし」が入り、枠が青い実線になる。
// 3 「省略できる項目をすべて必須にした型は、どう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 用紙 [480,330,960,330]、題「連絡先」 [500,350,300,60]、枠 [500,440,280,190]・[820,440,280,190]・[1140,440,280,190]、「山田」 [500,520,280,90]。
// 1: 1 に破線の枠 [820,440,280,190]・[1140,440,280,190]、「空き」 [820,520,280,90]・[1140,520,280,90]。
// 2: 1 に青い「なし」 [820,520,280,90]・[1140,520,280,90]。
// 3: 2 に「?」 [1540,350,200,220]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import receptionDesk from "../assets/art/reception-desk.png";
import { blue, ink, pink, useMotionTime } from "./required-parts";

const japanese = "Noto Sans JP";
const grey = "#DDDDE2";
const paper = "#F4F4F7";
const mute = "#595961";
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

const slots = [
  { caption: "氏名", x: 500 },
  { caption: "メール", x: 820 },
  { caption: "電話", x: 1140 },
] as const;

export default function ContactStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 0.8, 1.6, 0.8]);
  const show = progress(0, 0, 0.5);
  const empty = progress(1, 0, 0.4);
  const fill = progress(2, 0, 0.6);
  const question = progress(3, 0, 0.4);

  return (
    <div
      style={{
        ...box(0, 0, 1920, 1080),
        backgroundColor: "#fff",
        color: ink,
        fontFamily: japanese,
      }}
    >
      <Img src={receptionDesk} alt="" style={box(0, 0, 1920, 960)} />
      <div style={{ opacity: show }}>
        <div
          style={{
            ...box(480, 330, 960, 330),
            boxSizing: "border-box",
            backgroundColor: "#fff",
            border: `4px solid ${grey}`,
            borderRadius: 28,
            boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
          }}
        />
        <div
          style={{
            ...box(500, 350, 300, 60),
            display: "flex",
            alignItems: "center",
            fontSize: 40,
            fontWeight: 700,
          }}
        >
          連絡先
        </div>
        {slots.map(({ caption, x }, index) => {
          const isBlank = index > 0;
          const filled = isBlank ? fill : 0;
          const dashed = isBlank ? empty * (1 - fill) : 0;
          return (
            <div key={caption}>
              <div
                style={{
                  ...box(x, 440, 280, 190),
                  boxSizing: "border-box",
                  backgroundColor: paper,
                  border: `3px solid ${grey}`,
                  borderRadius: 20,
                }}
              />
              {isBlank ? (
                <>
                  <div
                    style={{
                      ...box(x, 440, 280, 190),
                      boxSizing: "border-box",
                      backgroundColor: "#fff",
                      border: `3px dashed ${mute}`,
                      borderRadius: 20,
                      opacity: dashed,
                    }}
                  />
                  <div
                    style={{
                      ...box(x, 440, 280, 190),
                      boxSizing: "border-box",
                      border: `4px solid ${blue}`,
                      borderRadius: 20,
                      opacity: filled,
                    }}
                  />
                </>
              ) : null}
              <div
                style={{
                  ...box(x, 454, 280, 44),
                  ...centered,
                  color: mute,
                  fontSize: 34,
                  fontWeight: 700,
                }}
              >
                {caption}
              </div>
              {isBlank ? (
                <>
                  <div
                    style={{
                      ...box(x, 520, 280, 90),
                      ...centered,
                      color: mute,
                      fontSize: 48,
                      fontWeight: 700,
                      opacity: empty * (1 - fill),
                    }}
                  >
                    空き
                  </div>
                  <div
                    style={{
                      ...box(x, 520, 280, 90),
                      ...centered,
                      color: blue,
                      fontSize: 58,
                      fontWeight: 700,
                      opacity: fill,
                      transform: `translateY(${-6 * (1 - fill)}px)`,
                    }}
                  >
                    なし
                  </div>
                </>
              ) : (
                <div
                  style={{
                    ...box(x, 520, 280, 90),
                    ...centered,
                    fontSize: 58,
                    fontWeight: 700,
                  }}
                >
                  山田
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div
        style={{
          ...box(1540, 350, 200, 220),
          ...centered,
          color: pink,
          fontSize: 190,
          fontWeight: 700,
          opacity: question,
          transform: `scale(${0.9 + 0.1 * question})`,
        }}
      >
        ?
      </div>
    </div>
  );
}
