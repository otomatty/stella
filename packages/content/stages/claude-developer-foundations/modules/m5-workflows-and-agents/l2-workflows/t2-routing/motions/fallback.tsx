// 文と動きの対応 (左にコード、右に図。コードは route の場面と同じ)
// 0 「ところが、classify が、予想外の種類を返すことがあります。」1 行目。右に赤い点線の「delivery」の札。
// 1 「行き先の表に無い種類では、route が空になります。」2 行目。classify から delivery へ矢印、赤い ✕。
// 2 「そこで、表に無い種類は、一般の行き先へ回します。」2 行目を書き換え (?? routes.general)。delivery から一般の札へ矢印。
// 3 「止まらずに、どの問い合わせにも答えを返せます。」一般の札をピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { code } from "./lib/code-lines";
import { C, Diagram } from "./lib/diagram";

export default function Fallback({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.8, 2.6, 3.0, 2.6]}
      code={{
        lines: code.route,
        lit: [[0], [1], [1], [1]],
        underlines: [{ line: 0, text: "kind", color: C.amber, b: 0 }],
        swaps: [{ line: 1, to: "const route = routes[kind] ?? routes.general;", b: 2 }],
        y: 320,
      }}
      nodes={[
        {
          id: "classify",
          x: 1380,
          y: 250,
          w: 380,
          h: 90,
          text: ["classify", "種類を調べる"],
          color: C.amber,
          b: 0,
        },
        {
          id: "r1",
          x: 1250,
          y: 620,
          w: 240,
          h: 190,
          text: ["refund", "返金の手順", "claude-opus-5-5"],
          color: C.blue,
          font: 23,
          b: 0,
        },
        {
          id: "r2",
          x: 1510,
          y: 620,
          w: 240,
          h: 190,
          text: ["technical", "技術の手順", "claude-opus-5-5"],
          color: C.violet,
          font: 23,
          b: 0,
        },
        {
          id: "r3",
          x: 1770,
          y: 620,
          w: 240,
          h: 190,
          text: ["general", "一般の手順", "claude-haiku-4-5"],
          color: C.amber,
          font: 23,
          b: 0,
        },
        {
          id: "unk",
          x: 1780,
          y: 250,
          w: 200,
          h: 80,
          text: ["delivery"],
          color: C.red,
          dashed: true,
          b: 0,
        },
      ]}
      arrows={[
        { from: [1330, 300], to: [1250, 515], color: C.ink, b: 0 },
        { from: [1380, 300], to: [1510, 515], color: C.ink, b: 0 },
        { from: [1430, 300], to: [1770, 515], color: C.ink, b: 0 },
        { from: [1570, 250], to: [1670, 250], color: C.red, b: 1 },
        { from: [1790, 300], to: [1790, 515], color: C.ink, b: 2 },
      ]}
      marks={[{ x: 1620, y: 250, kind: "cross", b: 1 }]}
      focus={[undefined, undefined, undefined, "r3"]}
    />
  );
}
