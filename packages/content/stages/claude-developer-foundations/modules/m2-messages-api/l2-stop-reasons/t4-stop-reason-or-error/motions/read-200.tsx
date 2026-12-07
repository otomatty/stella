// 文と動きの対応 (左にコード、右に図)
// 0 「記録では、注文 R17 の status が 200 です。」2 行目を明るくし、status に青の下線。応答の枠と「HTTP 200」の見出しが出る。
// 1 「status には、HTTP ステータスの番号が入ります。」(用語の幕。図は変えない)
// 2 「200 は、リクエストが成功したという番号です。」見出しの右に「成功」の札。
// 3 「届いた応答には、Claude の本文が入っています。」コードは全行を薄くする。本体に灰色の吹き出しと途中までの本文。
// 4 「止まった理由は、stop_reason に入っています。」3 行目を明るくし、stop_reason に紫の下線。紫の札が出る。
// 5 「max_tokens は、出力の上限に届いたという意味です。」札のまま。本文の終わりにピンクの切れ目の線。
// 6 「リクエストで決めた max_tokens は、30 でした。」5 行目を明るくする。上にリクエストの札 (max_tokens: 30) と下向きの矢印。
// 7 「同じリクエストを送り直しても、また途中で切れます。」応答の右からリクエストへ戻る矢印と「送り直し」の札。
// 8 「見直すのは、リクエストの max_tokens の値です。」5 行目のまま。リクエストの札の値をピンクの枠で囲む。
//
// 主な矩形 [x, y, 幅, 高さ]: コードの枠 [60,380,720,326]、応答の枠 [1020,340,720,416]、リクエストの札 [1160,125,440,100]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  colors,
  DownArrow,
  LoopArrow,
  Pill,
  RequestCard,
  ResponseFrame,
  textWidth,
} from "./lib/parts";
import { Appear, progress, Stage, useBeats, useTime } from "./lib/shared";

const lines = [
  "const record = {",
  '  order: "R17",',
  "  status: 200,",
  '  stop_reason: "max_tokens",',
  "  max_tokens: 30,",
  "};",
];
const TEXT = "返品は、注文履歴の";
const TEXT_FONT = 36;
const chars = Array.from(TEXT);

export default function Read200({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [1.2, 0, 1, 1.6, 1, 1, 1.2, 1.4, 1]);
  const shown = Math.ceil(progress(at(3), 0.3, 1.1) * chars.length);
  const prefix = chars.slice(0, shown).join("");
  const cutX = 40 + 30 + textWidth(TEXT, TEXT_FONT) + 8;
  return (
    <Stage>
      <Appear x={420} y={540} amount={progress(at(0), 0, 0.4)}>
        <g transform="translate(-420 -540)">
          <CodePane
            lines={lines}
            x={60}
            y={380}
            width={720}
            time={time}
            lit={[
              { at: beats[0].start, lines: [2] },
              { at: beats[3].start, lines: [] },
              { at: beats[4].start, lines: [3] },
              { at: beats[6].start, lines: [4] },
            ]}
            underlines={[
              { line: 2, text: "status", color: colors.status, from: beats[0].start },
              { line: 3, text: "stop_reason", color: colors.stop, from: beats[4].start },
            ]}
          />
        </g>
      </Appear>
      <ResponseFrame
        title="HTTP 200"
        amount={progress(at(0), 0.3, 0.5)}
        badge="成功"
        badgeColor={colors.status}
        badgeAmount={progress(at(2), 0, 0.4)}
      >
        <Appear x={360} y={105} amount={progress(at(3), 0, 0.4)}>
          <g transform="translate(-360 -105)">
            <rect x={40} y={40} width={640} height={130} rx={18} fill={colors.gray} />
            <text x={70} y={118} fontSize={TEXT_FONT} fontWeight={600} fill={colors.ink}>
              {prefix}
            </text>
            <g opacity={progress(at(5), 0, 0.4)}>
              <path
                d={`M ${cutX} 66 V 144`}
                stroke={colors.accent}
                strokeWidth={4}
                strokeDasharray="8 8"
              />
            </g>
          </g>
        </Appear>
        <Pill
          x={360}
          y={256}
          text="stop_reason: max_tokens"
          font={28}
          fill={colors.stop}
          color="white"
          mono
          amount={progress(at(4), 0, 0.4)}
        />
      </ResponseFrame>
      <DownArrow amount={progress(at(6), 0.2, 0.4)} />
      <RequestCard
        amount={progress(at(6), 0, 0.4)}
        value="max_tokens: 30"
        frame={progress(at(8), 0, 0.3)}
      />
      <LoopArrow draw={progress(at(7), 0.1, 1.0)} />
    </Stage>
  );
}
