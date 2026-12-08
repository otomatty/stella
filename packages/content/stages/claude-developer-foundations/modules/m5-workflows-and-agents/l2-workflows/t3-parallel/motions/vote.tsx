// 文と動きの対応 (左にコード、右に図)。用語「投票」の文は共通処理が重ねて出すので、beats には入らない。
// 0 「同じ確認を、違う指示で 3 回、同時に行います。」1〜3 行目。上に「問い合わせ」、下に指示 1〜3 の札と矢印。
// (用語「投票」の文)
// 1 「3 つの結果は、votes に集まります。」1 行目、votes に青の下線。「votes」の札と矢印。
// 2 「1 つでも問題ありとなれば、flagged は true になります。」4 行目。指示 2 が赤い「問題あり」になり、「flagged」の札。
// 3 「その場合は、返信を止めます。」5 行目。赤い「止める」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { code } from "./lib/code-lines";
import { C, Diagram } from "./lib/diagram";

export default function Vote({ beats }: MotionProps) {
  return (
    <Diagram
      beats={beats}
      seconds={[3.0, 2.8, 3.2, 2.2]}
      code={{
        lines: code.vote,
        lit: [[0, 1, 2], [0], [3], [4]],
        underlines: [
          { line: 0, text: "votes", color: C.blue, b: 1 },
          { line: 3, text: "flagged", color: C.amber, b: 2 },
        ],
        y: 380,
      }}
      nodes={[
        { id: "inq", x: 1510, y: 130, w: 300, h: 80, text: ["問い合わせ"], color: C.ink, b: 0 },
        {
          id: "p1",
          x: 1250,
          y: 330,
          w: 240,
          h: 100,
          text: ["指示 1", "問題なし"],
          color: C.violet,
          b: 0,
        },
        {
          id: "p2",
          x: 1510,
          y: 330,
          w: 240,
          h: 100,
          text: ["指示 2", "問題なし"],
          color: C.violet,
          b: 0,
          end: 2,
        },
        {
          id: "p2x",
          x: 1510,
          y: 330,
          w: 240,
          h: 100,
          text: ["指示 2", "問題あり"],
          color: C.red,
          solid: true,
          b: 2,
        },
        {
          id: "p3",
          x: 1770,
          y: 330,
          w: 240,
          h: 100,
          text: ["指示 3", "問題なし"],
          color: C.violet,
          b: 0,
        },
        {
          id: "votes",
          x: 1510,
          y: 600,
          w: 400,
          h: 90,
          text: ["votes", "3 つの結果"],
          color: C.blue,
          b: 1,
        },
        {
          id: "flagged",
          x: 1360,
          y: 840,
          w: 300,
          h: 90,
          text: ["flagged", "true"],
          color: C.amber,
          b: 2,
        },
        {
          id: "stop",
          x: 1740,
          y: 840,
          w: 200,
          h: 90,
          text: ["止める"],
          color: C.red,
          solid: true,
          b: 3,
        },
      ]}
      arrows={[
        { from: [1430, 175], to: [1280, 275], color: C.ink, b: 0 },
        { from: [1510, 175], to: [1510, 275], color: C.ink, b: 0 },
        { from: [1590, 175], to: [1740, 275], color: C.ink, b: 0 },
        { from: [1260, 385], to: [1420, 550], color: C.ink, b: 1 },
        { from: [1510, 385], to: [1510, 550], color: C.ink, b: 1 },
        { from: [1760, 385], to: [1600, 550], color: C.ink, b: 1 },
        { from: [1470, 650], to: [1400, 785], color: C.ink, b: 2 },
        { from: [1520, 840], to: [1630, 840], color: C.red, b: 3 },
      ]}
      focus={[undefined, undefined, "flagged", "stop"]}
    />
  );
}
