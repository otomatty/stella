// 文と動きの対応 (左にコード、右に図。コードの枠は [24,260,976,326]、1 行 45px)
// 0 「次の送信の前に、直近の応答のヘッダーを読みます。」1〜3 行目を明るくする。右に送信の点が 4 つ等間隔に出る。
// 1 「残りが 1 以下なら、送る前に待ちます。」4〜6 行目を明るくする。4 つ目の点に「残り 1」の札が付く。
// 2 「待つぶん、送る間隔が広がります。」5 行目を明るくする。4 つ目と 5 つ目の点の間が広がり、「5 秒待つ」の札が出る。
// 3 「429 になる前に、送る速さを落とせます。」赤い 429 の札に✕が付く。
//
// 文末の主な矩形 [x, y, 幅, 高さ]: 点の列 y=520 (x=1080,1180,1280,1380 と 1780)。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Label, Mark, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const requests = headers.get(",
  '  "anthropic-ratelimit-requests-remaining",',
  ");",
  "if (Number(requests) <= 1) {",
  "  await sleep(5000);",
  "}",
];
const XS = [1080, 1180, 1280, 1380, 1780];

export default function Slow({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.0, 2.6, 2.4, 3.0]);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={260}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2] },
          { at: beats[1].start, lines: [3, 4, 5] },
          { at: beats[2].start, lines: [4] },
          { at: beats[3].start, lines: [3, 4] },
        ]}
        underlines={[
          { line: 1, text: "requests-remaining", color: colors.blue, from: beats[0].start },
          { line: 4, text: "sleep(5000)", color: colors.blue, from: beats[2].start },
        ]}
      />
      <line x1={1060} y1={520} x2={1840} y2={520} stroke={colors.gray} strokeWidth={5} />
      {XS.map((x, i) => (
        <Appear
          key={x}
          x={x}
          y={520}
          amount={i < 4 ? progress(at(0), 0.5 + i * 0.4, 0.4) : progress(at(2), 0.6, 0.4)}
        >
          <circle r={22} fill={colors.blue} />
        </Appear>
      ))}
      <Pill x={1380} y={430} text="残り 1" font={30} amount={progress(at(1), 0.4, 0.4)} />
      <Pill x={1580} y={600} text="5 秒待つ" font={30} amount={progress(at(2), 0.3, 0.4)} />
      <Pill
        x={1580}
        y={800}
        text="429"
        font={36}
        fill={colors.red}
        color="white"
        mono
        amount={progress(at(3), 0, 0.4)}
      />
      <Mark x={1580} y={800} kind="ng" amount={progress(at(3), 0.8, 0.4)} size={48} />
      <Label x={1580} y={890} text="避けられる" size={30} opacity={progress(at(3), 1.0, 0.4)} />
    </Stage>
  );
}
