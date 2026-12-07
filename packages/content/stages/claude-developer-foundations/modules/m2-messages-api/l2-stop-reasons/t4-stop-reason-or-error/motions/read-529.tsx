// 文と動きの対応 (左にコード、右に図)
// 0 「注文 R24 の記録では、status が 529 です。」3 行目を明るくし、status に青の下線。応答の枠と「HTTP 529」の見出しが出る。
// 1 「4 か 5 で始まる番号は、HTTP のエラーです。」見出しの右に赤の「エラー」の札。
// 2 「エラーの応答には、エラーの内容が入ります。」4 行目を明るくし、error に赤の下線。本体に赤い枠のエラーの内容 (overloaded_error)。
// 3 「overloaded_error は、API が一時的に混み合っている意味です。」本体の下に「一時的な混雑」の札。
// 4 「一時的な混雑なら、送り直す候補になります。」リクエストの札と下向きの矢印、応答の右から戻る「送り直し」の矢印。
//
// 主な矩形 [x, y, 幅, 高さ]: コードの枠 [60,400,720,281]、応答の枠 [1020,340,720,416]、リクエストの札 [1160,125,440,100]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, DownArrow, LoopArrow, MONO, Pill, RequestCard, ResponseFrame } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useTime } from "./lib/shared";

const lines = [
  "const record = {",
  '  order: "R24",',
  "  status: 529,",
  '  error: "overloaded_error",',
  "};",
];

export default function Read529({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [1.2, 1, 1.2, 1.2, 1.6]);
  return (
    <Stage>
      <Appear x={420} y={540} amount={progress(at(0), 0, 0.4)}>
        <g transform="translate(-420 -540)">
          <CodePane
            lines={lines}
            x={60}
            y={400}
            width={720}
            time={time}
            lit={[
              { at: beats[0].start, lines: [2] },
              { at: beats[2].start, lines: [3] },
            ]}
            underlines={[
              { line: 2, text: "status", color: colors.status, from: beats[0].start },
              { line: 3, text: "error", color: colors.error, from: beats[2].start },
            ]}
          />
        </g>
      </Appear>
      <ResponseFrame
        title="HTTP 529"
        amount={progress(at(0), 0.3, 0.5)}
        badge="エラー"
        badgeColor={colors.error}
        badgeAmount={progress(at(1), 0, 0.4)}
      >
        <Appear x={360} y={105} amount={progress(at(2), 0, 0.4)}>
          <g transform="translate(-360 -105)">
            <rect
              x={40}
              y={40}
              width={640}
              height={130}
              rx={18}
              fill="white"
              stroke={colors.error}
              strokeWidth={5}
            />
            <text x={70} y={86} fontSize={24} fontFamily={MONO} fill={colors.error}>
              error
            </text>
            <text
              x={70}
              y={142}
              fontSize={40}
              fontWeight={600}
              fontFamily={MONO}
              fill={colors.error}
            >
              overloaded_error
            </text>
          </g>
        </Appear>
        <Pill x={360} y={256} text="一時的な混雑" font={28} amount={progress(at(3), 0, 0.4)} />
      </ResponseFrame>
      <DownArrow amount={progress(at(4), 0, 0.3)} />
      <RequestCard amount={progress(at(4), 0, 0.3)} />
      <LoopArrow draw={progress(at(4), 0.3, 1.0)} />
    </Stage>
  );
}
