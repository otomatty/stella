// 文と動きの対応 (左にコード、右に図。コードの枠は [24,250,976,416]、1 行 45px)
// motion の beats は、用語の幕 (term) の文を数えない。
// 0 「コードでは、送る処理を for で繰り返します。」1 行目を明るくする。右に何回目かの縦の並びの枠が出る。
// 1 「n は、何回目の試行かを表します。」1 行目の n に青の下線。右の 1 行目に「n = 0」の札。
// 2 「応答が成功なら、そこで終わります。」2〜3 行目を明るくする。右上に「成功なら終わる」の札。
// 3 「失敗したら、待ってから次に進みます。」4 行目を明るくする。n = 0 の行に 0.5 秒の青い帯。
// 4 「n が 1 になると、待つ時間は倍の 1 秒です。」n = 1 の行に 1 秒の帯。
// 5 「n が 2 になると、待つ時間はさらに倍の 2 秒です。」n = 2 の行に 2 秒の帯。
// 6 「n が maxRetries を超えたら、繰り返しが終わります。」1 行目を明るくし、maxRetries に赤の下線。n = 3 の行に 4 秒の帯と、赤い「上限で終了」。
// (用語の幕 「このように、間隔を倍に広げる待ち方を、指数バックオフと呼びます。」)
//
// 文末の主な矩形 [x, y, 幅, 高さ]: 行 y=420・520・620・720 (帯は x=1290.. で 1 秒 140px)。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Label, MONO, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const maxRetries = 3;",
  "for (let n = 0; n <= maxRetries; n++) {",
  "  const res = await send(request);",
  "  if (res.ok) return res;",
  "  await sleep(500 * 2 ** n);",
  "}",
  'throw new Error("送り直しの上限");',
];
const waits = [
  { n: 0, sec: 0.5, label: "0.5 秒" },
  { n: 1, sec: 1, label: "1 秒" },
  { n: 2, sec: 2, label: "2 秒" },
  { n: 3, sec: 4, label: "4 秒" },
];
const rowY = (n: number) => 430 + n * 100;

export default function Loop({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.6, 2.4, 2.2, 2.6, 3.0, 3.4, 3.8]);
  const bar = [
    progress(at(3), 0.3, 0.6),
    progress(at(4), 0.3, 0.6),
    progress(at(5), 0.3, 0.6),
    progress(at(6), 0.3, 0.8),
  ];
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={250}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2, 3] },
          { at: beats[3].start, lines: [4] },
          { at: beats[6].start, lines: [1] },
        ]}
        underlines={[
          { line: 1, text: "n", color: colors.blue, from: beats[1].start, to: beats[2].start },
          { line: 4, text: "2 ** n", color: colors.blue, from: beats[3].start },
          { line: 1, text: "maxRetries", color: colors.red, from: beats[6].start },
        ]}
      />
      {waits.map((w, i) => (
        <g key={w.n}>
          <Appear x={1100} y={rowY(w.n)} amount={i === 0 ? progress(at(1), 0.2, 0.4) : bar[i - 1]}>
            <text
              textAnchor="middle"
              y={11}
              fontSize={32}
              fontWeight={700}
              fontFamily={MONO}
              fill={colors.ink}
            >
              {`n = ${w.n}`}
            </text>
          </Appear>
          <rect
            x={1230}
            y={rowY(w.n) - 26}
            width={w.sec * 140 * bar[i]}
            height={52}
            rx={10}
            fill={colors.blue}
          />
          <Label
            x={1230 + w.sec * 140 + 16}
            y={rowY(w.n) + 11}
            text={w.label}
            size={32}
            anchor="start"
            opacity={bar[i]}
          />
        </g>
      ))}
      <Pill x={1520} y={300} text="成功なら終わる" font={32} amount={progress(at(2), 0.2, 0.4)} />
      <Pill
        x={1500}
        y={rowY(4)}
        text="上限で終了"
        font={34}
        fill={colors.red}
        color="white"
        amount={progress(at(6), 1.0, 0.4)}
      />
    </Stage>
  );
}
