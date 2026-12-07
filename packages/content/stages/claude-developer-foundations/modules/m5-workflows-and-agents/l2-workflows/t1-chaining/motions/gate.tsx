// 文と動きの対応 (左にコード、右に図)。用語「ゲート」の文は共通処理が重ねて出すので、beats には入らない。
// 0 「先に、構成に返品期限があるかを、コードで確かめます。」2 行目を明るくし、橙の点線の「確かめる」の札が途中に出る。
// (用語「ゲート」の文)
// 1 「足りなければ、ここで止まり、本文は書きません。」3 行目。札から右の赤い「止まる」へ矢印。
// 2 「通れば、構成を使って、次の呼び出しへ進みます。」5 行目。札の下に緑の○。
// 3 「構成が崩れていれば、本文を書く前に気づけます。」2〜3 行目。札をピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { code } from "./lib/code-lines";
import { C, Diagram } from "./lib/diagram";

export default function Gate({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[2.6, 2.6, 2.6, 2.6]}
      code={{
        lines: code.chain,
        lit: [[1], [2], [4], [1, 2]],
        underlines: [{ line: 1, text: "includes", color: C.amber, b: 0 }],
      }}
      nodes={[
        {
          id: "outline",
          x: 1380,
          y: 260,
          w: 420,
          h: 110,
          text: ["outline", "返信の構成"],
          color: C.blue,
          b: 0,
        },
        {
          id: "draft",
          x: 1380,
          y: 820,
          w: 420,
          h: 110,
          text: ["draft", "返信の本文"],
          color: C.violet,
          b: 0,
        },
        {
          id: "gate",
          x: 1380,
          y: 540,
          w: 340,
          h: 100,
          text: ["確かめる"],
          color: C.amber,
          dashed: true,
          b: 0,
        },
        {
          id: "stop",
          x: 1780,
          y: 540,
          w: 190,
          h: 90,
          text: ["止まる"],
          color: C.red,
          solid: true,
          b: 1,
        },
      ]}
      arrows={[
        { from: [1380, 320], to: [1380, 760], color: C.ink, b: 0 },
        { from: [1550, 540], to: [1675, 540], color: C.red, b: 1 },
      ]}
      marks={[{ x: 1380, y: 680, kind: "check", b: 2 }]}
      focus={[undefined, undefined, undefined, "gate"]}
    />
  );
}
