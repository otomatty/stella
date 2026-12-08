// 文と動きの対応 (左にコード、右に図。コードの枠は [24,300,976,371]、1 行 45px)
// motion の beats は、用語の幕 (term) の文を数えない。
// 0 「すべての応答には、request-id ヘッダーが付いています。」1 行目を明るくし、request-id に紫の下線。右上に「応答のヘッダー」の札。
// (用語の幕 「この値を、request ID と呼びます。」)
// 1 「値は req_ で始まる、リクエストごとに違う文字列です。」1 行目の値に紫の下線。右中央に同じ値の紫の札と矢印。
// 2 「エラーの応答では、本文にも、同じ ID が入っています。」3〜5 行目を明るくする。右下に「エラーの応答の本文」の札と矢印。
// 3 「本文の項目名は、request_id です。」5 行目の request_id に紫の下線。
// 4 「どちらの場所でも、同じ文字列です。」1 行目と 5 行目を明るくし、紫の札をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]: 札 [1215,495,540,90]、ヘッダーの札 (1480,330)、本文の札 (1480,760)。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, Pill } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const ID = "req_018EeWyXxfu5pfWkrYcMdjWG";
const code = [
  `request-id: ${ID}`,
  "{",
  '  "type": "error",',
  '  "error": { "type": "overloaded_error" },',
  `  "request_id": "${ID}"`,
  "}",
];

export default function Ids({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.0, 3.4, 3.4, 2.2, 2.4]);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={300}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[2].start, lines: [2, 3, 4] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [0, 4] },
        ]}
        underlines={[
          {
            line: 0,
            text: "request-id",
            color: colors.violet,
            from: beats[0].start,
            to: beats[1].start,
          },
          { line: 0, text: ID, color: colors.violet, from: beats[1].start },
          { line: 4, text: "request_id", color: colors.violet, from: beats[3].start },
        ]}
      />
      <Pill x={1480} y={330} text="応答のヘッダー" font={34} amount={progress(at(0), 0.4, 0.4)} />
      <Pill
        x={1480}
        y={760}
        text="エラーの応答の本文"
        font={34}
        amount={progress(at(2), 0.3, 0.4)}
      />
      <Pill
        x={1480}
        y={540}
        text={ID}
        font={28}
        fill={colors.violet}
        color="white"
        mono
        amount={progress(at(1), 0.2, 0.5)}
        frame={progress(at(4), 0.3, 0.4)}
      />
      <Arrow from={{ x: 1480, y: 380 }} to={{ x: 1480, y: 490 }} draw={progress(at(1), 0.5, 0.5)} />
      <Arrow from={{ x: 1480, y: 710 }} to={{ x: 1480, y: 590 }} draw={progress(at(2), 0.7, 0.5)} />
    </Stage>
  );
}
