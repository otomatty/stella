// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の机に、連絡先の用紙が 2 枚あります。」左右に用紙が出る。左は氏名・メール・電話がすべて書いてある。右は氏名だけ。
// 1 「右の用紙は、メールと電話が空いています。」右の用紙のメールと電話の枠が破線になり、「空き」の札が出る。
// 2 「全項目が書いてある用紙だけを、そろった連絡先として扱いたいと思います。」
//   左の用紙が紫の枠で囲まれ、紫の「そろい」の札が付く。右の用紙は薄くなる。
// 3 「そろっているかを確かめた結果を、型にも伝えるには、どう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 左の用紙 [200,300,700,340]、右の用紙 [1020,300,700,340]、題「連絡先」 [220,316,300,50]・[1040,316,300,50]、
//    枠 [220+216×n, 390, 200, 220] (右は 1040+216×n)、左の値 「山田」「a@x.jp」「0120-1234」、右の値 「山田」。
// 1: 右の 1・2 番の枠 [1256,390,200,220]・[1472,390,200,220] に破線、「空き」 [1256,470,200,70]・[1472,470,200,70]。
// 2: 左に紫の枠 [188,288,724,364]、「そろい」 [220,580,200,44] 付近。右の用紙は薄くなる。
// 3: 「?」 [860,60,200,200]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import receptionDesk from "../assets/art/reception-desk.png";
import { ink, pink, useMotionTime, violet } from "./guard-parts";

const japanese = "Noto Sans JP";
const grey = "#DDDDE2";
const paper = "#F4F4F7";
const mute = "#595961";
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

const captions = ["氏名", "メール", "電話"] as const;
const leftValues = ["山田", "a@x.jp", "0120-1234"] as const;

function Sheet({
  x,
  values,
  empty,
  dim,
}: {
  x: number;
  values: readonly (string | null)[];
  empty: number;
  dim: number;
}) {
  return (
    <div style={{ opacity: dim }}>
      <div
        style={{
          ...box(x, 300, 700, 340),
          boxSizing: "border-box",
          backgroundColor: "#fff",
          border: `4px solid ${grey}`,
          borderRadius: 28,
          boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
        }}
      />
      <div
        style={{
          ...box(x + 20, 316, 300, 50),
          display: "flex",
          alignItems: "center",
          fontSize: 36,
          fontWeight: 700,
        }}
      >
        連絡先
      </div>
      {captions.map((caption, index) => {
        const sx = x + 20 + 216 * index;
        const value = values[index];
        return (
          <div key={caption}>
            <div
              style={{
                ...box(sx, 390, 200, 220),
                boxSizing: "border-box",
                backgroundColor: paper,
                border: `3px solid ${grey}`,
                borderRadius: 20,
              }}
            />
            {value === null ? (
              <div
                style={{
                  ...box(sx, 390, 200, 220),
                  boxSizing: "border-box",
                  backgroundColor: "#fff",
                  border: `3px dashed ${mute}`,
                  borderRadius: 20,
                  opacity: empty,
                }}
              />
            ) : null}
            <div
              style={{
                ...box(sx, 402, 200, 44),
                ...centered,
                color: mute,
                fontSize: 30,
                fontWeight: 700,
              }}
            >
              {caption}
            </div>
            {value === null ? (
              <div
                style={{
                  ...box(sx, 470, 200, 70),
                  ...centered,
                  color: mute,
                  fontSize: 44,
                  fontWeight: 700,
                  opacity: empty,
                }}
              >
                空き
              </div>
            ) : (
              <div
                style={{
                  ...box(sx, 470, 200, 70),
                  ...centered,
                  fontSize: 32,
                  fontWeight: 700,
                }}
              >
                {value}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function ContactCheckStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 0.8, 1.6, 0.8]);
  const show = progress(0, 0, 0.5);
  const empty = progress(1, 0, 0.4);
  const pick = progress(2, 0, 0.6);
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
        <Sheet x={200} values={leftValues} empty={0} dim={1} />
        <Sheet x={1020} values={["山田", null, null]} empty={empty} dim={1 - 0.65 * pick} />
        <div
          style={{
            ...box(188, 288, 724, 364),
            boxSizing: "border-box",
            border: `6px solid ${violet}`,
            borderRadius: 34,
            opacity: pick,
          }}
        />
        <div
          style={{
            ...box(560, 306, 320, 64),
            ...centered,
            color: violet,
            fontSize: 44,
            fontWeight: 700,
            opacity: pick,
          }}
        >
          そろい
        </div>
      </div>
      <div
        style={{
          ...box(860, 60, 200, 200),
          ...centered,
          color: pink,
          fontSize: 180,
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
