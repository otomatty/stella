// 文と動きの対応 (左にコード、右に図。コードの枠は [24,330,976,146]、1 行 45px)
// 0 「SDK では、応答の _request_id から、request ID を読めます。」1〜2 行目を明るくし、_request_id に紫の下線。右にログの枠とエラー行 3 つ。
// 1 「この値を、ログに記録します。」2 行目を明るくする。ログの 1 行目に紫の札。
// 2 「ログには、時刻と request ID が並びます。」ログの 2 行目に紫の札。
// 3 「エラーのときも、本文の request_id を記録します。」コードは薄くする。ログの 3 行目 (エラー) に紫の札。
//
// 文末の主な矩形 [x, y, 幅, 高さ]: ログの行 [110,300,800,90]・[110,420,800,90]・[110,540,800,90]。ここではログを x+900 に移して使う。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { LogRow, LogTitle } from "./lib/log";
import { colors } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const response = await ask(params);",
  "logger.info({ requestId: response._request_id });",
];

export default function Sdk({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.4, 1.8, 2.4, 3.0]);
  const rows = [
    { text: "21:04 成功", error: false, tag: progress(at(1), 0.3, 0.4) },
    { text: "21:05 成功", error: false, tag: progress(at(2), 0.3, 0.4) },
    { text: "21:06 エラー", error: true, tag: progress(at(3), 0.3, 0.4) },
  ];
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [1] },
          { at: beats[3].start, lines: [] },
        ]}
        underlines={[{ line: 1, text: "_request_id", color: colors.violet, from: beats[0].start }]}
      />
      <g transform="translate(940 0)">
        <LogTitle amount={progress(at(0), 0.5, 0.4)} />
        {rows.map((row, i) => (
          <LogRow
            key={row.text}
            y={300 + i * 120}
            text={row.text}
            error={row.error}
            amount={progress(at(0), 0.6 + i * 0.3, 0.4)}
            tag={row.tag}
          />
        ))}
      </g>
    </Stage>
  );
}
