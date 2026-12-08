// 文と動きの対応 (左にコード、右に図。コードの枠は [24,270,976,416]、1 行 45px)
// 0 「コードでは、応答の stop_reason を switch で調べます。」0 行目を明るくする。図に、灰色の札のカードと行き先の枠 3 つ (灰色) が出る。
// 1 「case end_turn は、答えを終えた応答です。」1 行目を明るくし、end_turn に青の下線。カードの札が青の end_turn になる。
// 2 「この応答は、答えとして利用者に見せます。」2 行目を明るくする。1 つ目の枠が青になり、カードが入る。
// 3 「case max_tokens は、上限に届いた応答です。」3 行目を明るくし、max_tokens に紫の下線。2 枚目のカードが紫の札で出る。
// 4 「この応答は、途中で切れたものとして扱います。」4 行目を明るくする。2 つ目の枠が紫になり、カードが入る。
// 5 「default は、ほかのすべての値です。」5 行目を明るくし、default に橙の下線。3 枚目のカードが橙の札 (refusal) で出る。
// 6 「この応答は、いったんエラー用の処理に渡します。」6 行目を明るくする。3 つ目の枠が橙になり、カードが入る。
// 7 「止まった理由ごとに、行き先が分かれました。」0 行目を明るくする。3 つの枠に緑の○が付く。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 元のカード: 中心 [1210,520]、幅 320。行き先の枠: [1500,235,360,170]・[1500,435,360,170]・[1500,635,360,170]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import { GREEN } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, ReplyCard, reasonColors, replies } from "./lib/parts";
import { Appear, flight, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "switch (response.stop_reason) {",
  '  case "end_turn":',
  "    return showAnswer(response);",
  '  case "max_tokens":',
  "    return showTruncated(response);",
  "  default:",
  "    return showError(response);",
  "}",
];
const PANE = { x: 24, y: 270, width: 976 };
const SOURCE = { x: 1210, y: 540 };
const CARD_WIDTH = 320;
const MINI = 0.75;
const BOX = { x: 1500, width: 360, height: 170 };
const BOX_Y = [235, 435, 635];
const labels = ["答えとして表示", "切れた応答として扱う", "エラー用の処理"];
const colorOf = [reasonColors.end_turn, reasonColors.max_tokens, reasonColors.refusal];
const target = (i: number) => ({ x: BOX.x + BOX.width / 2, y: BOX_Y[i] + 122 });

export default function Branch({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.2, 2.0, 2.2, 2.0, 2.2, 2.0, 2.2, 1.6]);
  // 行き先の枠が色づく文 (2・4・6)、カードが入る動き、カードが元の位置に出る文 (0・3・5)
  const activate = [progress(at(2), 0, 0.3), progress(at(4), 0, 0.3), progress(at(6), 0, 0.3)];
  const enter = [
    progress(at(2), 0.15, 1.0),
    progress(at(4), 0.15, 1.0),
    progress(at(6), 0.15, 1.0),
  ];
  const appear = [progress(at(0), 0.3, 0.4), progress(at(3), 0, 0.4), progress(at(5), 0, 0.4)];
  const tab = [progress(at(1), 0, 0.3), progress(at(3), 0, 0.3), progress(at(5), 0, 0.3)];
  const check = progress(at(7), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={code}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [4] },
          { at: beats[5].start, lines: [5] },
          { at: beats[6].start, lines: [6] },
          { at: beats[7].start, lines: [0] },
        ]}
        underlines={[
          { line: 1, text: "end_turn", color: colorOf[0], from: beats[1].start },
          { line: 3, text: "max_tokens", color: colorOf[1], from: beats[3].start },
          { line: 5, text: "default", color: colorOf[2], from: beats[5].start },
        ]}
      />
      {labels.map((label, i) => {
        const color = activate[i] > 0 ? colorOf[i] : colors.faint;
        return (
          <g key={label}>
            <Appear
              x={BOX.x + BOX.width / 2}
              y={BOX_Y[i] + BOX.height / 2}
              amount={progress(at(0), 0, 0.4)}
            >
              <rect
                x={-BOX.width / 2}
                y={-BOX.height / 2}
                width={BOX.width}
                height={BOX.height}
                rx={18}
                fill="white"
                stroke={colors.faint}
                strokeWidth={4}
              />
              <rect
                x={-BOX.width / 2}
                y={-BOX.height / 2}
                width={BOX.width}
                height={BOX.height}
                rx={18}
                fill="none"
                stroke={color}
                strokeWidth={6}
                opacity={activate[i]}
              />
              <text
                y={-BOX.height / 2 + 42}
                textAnchor="middle"
                fontSize={28}
                fontWeight={700}
                fill={activate[i] > 0 ? colorOf[i] : colors.muted}
              >
                {label}
              </text>
            </Appear>
            <Appear x={BOX.x + BOX.width - 34} y={BOX_Y[i] + BOX.height - 30} amount={check}>
              <circle r={22} fill={GREEN} />
              <path
                d="M -10 0 L -3 8 L 11 -8"
                fill="none"
                stroke="white"
                strokeWidth={5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Appear>
          </g>
        );
      })}
      {replies.map((reply, i) => {
        const p = flight(SOURCE, target(i), enter[i], 40);
        const scale = 1 - (1 - MINI) * enter[i];
        return (
          <g
            key={reply.reason}
            transform={`translate(${p.x} ${p.y}) scale(${scale})`}
            opacity={appear[i]}
          >
            <ReplyCard
              lines={reply.lines}
              tab="stop_reason"
              tabColor={colors.muted}
              tabAmount={i === 0 ? 1 - tab[0] : 0}
              width={CARD_WIDTH}
              font={21}
            />
            <ReplyCard
              lines={[]}
              body={false}
              tab={reply.reason}
              tabColor={colorOf[i]}
              tabAmount={i === 0 ? tab[0] : 1}
              width={CARD_WIDTH}
              font={21}
            />
          </g>
        );
      })}
    </Stage>
  );
}
