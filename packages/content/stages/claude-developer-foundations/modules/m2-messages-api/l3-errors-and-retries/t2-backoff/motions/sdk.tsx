// 文と動きの対応 (左にコード、右に図。コードの枠は [24,330,976,146]、1 行 45px)
// 0 「SDK は、失敗したリクエストを、既定で 2 回まで送り直します。」1 行目を明るくする。右に点が 3 つ (最初の 1 回と、送り直し 2 回)。
// 1 「待つ時間は、retry-after があれば、その秒数に従います。」右の点の間に紫の帯と札 (retry-after の秒数)。
// 2 「なければ、0.5 秒から 8 秒の指数バックオフです。」紫の札が薄くなり、青の札 (0.5〜8 秒) が出る。
// 3 「回数は、maxRetries の設定で変えられます。」1 行目が maxRetries: 5 に書き換わり、点が 6 つになる。
// 4 「0 にすると、送り直しをしません。」2 行目を明るくし、点が 1 つになる。
//
// 文末の主な矩形 [x, y, 幅, 高さ]: 点の列 y=520 (x=1130..1780、間隔 130)。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Label, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const client = new Anthropic();",
  "const strict = new Anthropic({ maxRetries: 0 });",
];
const X = (i: number) => 1060 + i * 150;

export default function Sdk({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.2, 3.0, 3.0, 2.2, 2.0]);
  const dot = (i: number) => {
    if (i === 0) return progress(at(0), 0.2, 0.4);
    if (i < 3) return progress(at(0), 0.5 + i * 0.4, 0.4) * (1 - progress(at(4), 0, 0.4));
    return progress(at(3), 0.3 + (i - 3) * 0.3, 0.4) * (1 - progress(at(4), 0, 0.4));
  };
  const first = progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.4));
  const second = progress(at(2), 0.2, 0.4) * (1 - progress(at(3), 0, 0.3));
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[3].start, lines: [0] },
          { at: beats[4].start, lines: [1] },
        ]}
        underlines={[
          {
            line: 0,
            text: "maxRetries",
            color: colors.blue,
            from: beats[3].start,
            to: beats[4].start,
          },
          { line: 1, text: "maxRetries: 0", color: colors.red, from: beats[4].start },
        ]}
        swaps={[
          { line: 0, to: "const client = new Anthropic({ maxRetries: 5 });", at: beats[3].start },
        ]}
      />
      {Array.from({ length: 6 }, (_, i) => (
        <Appear key={X(i)} x={X(i)} y={520} amount={dot(i)}>
          <circle r={26} fill={i === 0 ? colors.ink : colors.blue} />
        </Appear>
      ))}
      <Label x={X(0)} y={600} text="最初" size={28} opacity={dot(0)} />
      <Label x={X(1) + 75} y={600} text="送り直し" size={28} opacity={dot(1)} />
      <Pill
        x={1370}
        y={420}
        text="retry-after の秒数"
        font={30}
        fill={colors.violet}
        color="white"
        amount={first}
      />
      <Pill
        x={1370}
        y={420}
        text="0.5 秒から 8 秒"
        font={30}
        fill={colors.blue}
        color="white"
        amount={second}
      />
    </Stage>
  );
}
