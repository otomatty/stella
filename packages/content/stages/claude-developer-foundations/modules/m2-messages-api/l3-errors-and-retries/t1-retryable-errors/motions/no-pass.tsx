// 文と動きの対応 (図だけ。通らない 3 つの失敗を並べる)
// 0 「一方、送り直しても通らない失敗もあります。」3 枚のカードの枠と、送り直しの矢印に✕が出る。
// 1 「400 は、リクエストの形や中身に誤りがあります。」1 枚目に 400 の札と説明。
// 2 「401 は、API キーなどの認証に問題があります。」2 枚目に 401 の札と説明。
// 3 「利用額の上限に届いた 429 は、上限が戻るまで通りません。」3 枚目に 429 の札と、retry-after なしの札。
// 4 「この 3 つは、同じ内容を送り直しても、通りません。」3 枚の✕がピンクの枠で囲まれる。
//
// 主な矩形 [x, y, 幅, 高さ]: カード [200,230,440,500]・[740,230,440,500]・[1280,230,440,500]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Box, colors, Label, Loop, Mark, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const cards = [
  { status: "400", color: colors.red, lines: ["リクエストの", "形や中身の誤り"], note: "" },
  { status: "401", color: colors.red, lines: ["API キーなどの", "認証の問題"], note: "" },
  {
    status: "429",
    color: colors.blue,
    lines: ["利用額の上限に", "届いた"],
    note: "retry-after なし",
  },
];
const XS = [420, 960, 1500];

export default function NoPass({ beats }: MotionProps) {
  const at = useBeats(beats, [2.0, 2.6, 2.6, 3.4, 3.0]);
  const reveal = [progress(at(1), 0, 0.45), progress(at(2), 0, 0.45), progress(at(3), 0, 0.45)];
  return (
    <Stage>
      {cards.map((card, i) => (
        <g key={card.status}>
          <Box
            x={XS[i]}
            y={480}
            width={440}
            height={500}
            amount={progress(at(0), i * 0.3, 0.45)}
            frame={progress(at(4), 0.2 + i * 0.1, 0.3)}
          >
            <Appear y={-170} amount={reveal[i]}>
              <Pill x={0} y={0} text={card.status} font={40} fill={card.color} color="white" mono />
            </Appear>
            <Appear y={-60} amount={reveal[i]}>
              {card.lines.map((line, row) => (
                <Label key={line} y={row * 44} text={line} size={32} />
              ))}
            </Appear>
            {card.note ? (
              <Appear y={80} amount={reveal[i]}>
                <Label text={card.note} size={28} mono color={colors.muted} />
              </Appear>
            ) : null}
            <Loop
              x={0}
              y={150}
              draw={progress(at(0), 0.4 + i * 0.3, 0.6)}
              r={44}
              color={colors.muted}
            />
            <Mark x={0} y={150} kind="ng" amount={progress(at(0), 0.9 + i * 0.3, 0.4)} size={52} />
          </Box>
        </g>
      ))}
    </Stage>
  );
}
