// 文と動きの対応 (左にコード、右に図)。用語「モデルの選択」の文は共通処理が重ねて出すので、beats には入らない。
// 0 「まず、classify で、問い合わせの種類を調べます。」1 行目、kind に橙の下線。右上に「classify」の札。
// 1 「その種類から、行き先の route を選びます。」2 行目。下に 3 つの行き先の札と矢印。
// 2 「行き先ごとに、使う system が決まっています。」6 行目。札の「〜の手順」をピンクの枠で囲む (技術)。
// 3 「model も、行き先ごとに決まっています。」4 行目。札のモデル名をたどるため一般の札を囲む。
// 4 「簡単な質問には、小さく安いモデルを選びます。」4 行目。一般の札をピンクの枠で囲む。
// (用語「モデルの選択」の文)
// 5 「種類ごとに、指示とモデルが振り分けられました。」1〜2 行目。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { code } from "./lib/code-lines";
import { C, Diagram } from "./lib/diagram";

export default function Route({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.4, 2.6, 2.4, 2.4, 2.6, 2.6]}
      code={{
        lines: code.route,
        lit: [[0], [1], [5], [3], [3], [0, 1]],
        underlines: [
          { line: 0, text: "kind", color: C.amber, b: 0 },
          { line: 3, text: "model", color: C.blue, b: 3 },
        ],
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
          b: 1,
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
          b: 1,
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
          b: 1,
        },
      ]}
      arrows={[
        { from: [1330, 300], to: [1250, 515], color: C.ink, b: 1 },
        { from: [1380, 300], to: [1510, 515], color: C.ink, b: 1 },
        { from: [1430, 300], to: [1770, 515], color: C.ink, b: 1 },
      ]}
      focus={[undefined, undefined, "r2", undefined, "r3"]}
    />
  );
}
