// 文と動きの対応 (左にコード、右に図)。
// 読み上げは 8 文。6 文目 (キャッシュと呼ぶ) は term の文で、motion の beats には入らない。
// motion の beats は次の 7 つ (番号は motion の beats の番号。カッコは読み上げの文の番号)。
// 0 (0)「カード箱に当たる widths が空で始まります。」2 行目を明るくし、widths に青の下線。枠と青の札 widths・空の箱。
// 1 (1)「C3 が仮引数 code に入ります。」3 行目を明るくし、code にピンクの下線。見出し「1 回目」、code の値 "C3"。
// 2 (2)「key には棚札の目印が付きます。」4 行目を明るくする。key の値 "棚札:C3"。
// 3 (3)「読み出した幅が undefined か確かめます。」5 行目を明るくし、widths[key] に青の下線。saved の値 undefined。
// 4 (4)「未登録なので、calc で幅を求めます。」7 行目を明るくし、calc(code) に紫の下線。紫の札 calc の横に幅 4。
// 5 (5)「幅を棚札ごとのキーに保存します。」8 行目を明るくし、widths[key] に青の下線。青の箱にカード「棚札:C3 / 4」が入る。
// 6 (7)「保存済みなら前の幅を返します。」6 行目を明るくし、return saved にピンクの下線。見出しが「2 回目」に替わる。
//   saved の値が 4 になりピンクの枠で囲む。calc の札と求めた幅を薄くする。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 0: 枠 [1044,250,832,370]、青の札 [1064,359,190,72]、空の箱 [1300,310,270,170]、紫の札 [1064,514,150,72]。
// 1: 見出し [1060,190,500,44]、code の札 [1064,648,160,64]・箱 [1250,648,320,64]。
// 2: key の札 [1064,728,160,64]・箱 [1250,728,320,64]。
// 3: saved の札 [1064,808,160,64]・箱 [1250,808,320,64]。
// 4: 求めた幅の箱 [1300,514,130,72]。
// 5: 青の箱にカード [1310,320,250,150]。
// 6: saved の箱の枠 [1240,798,340,84]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blue, pink, useMotionTime, violet, WidthsCanvas, WidthsDiagram } from "./widths-parts";

const lines = [
  "// keepWidths の中",
  "const widths: { [key: string]: number } = {};",
  "return (code) => {",
  // biome-ignore lint/suspicious/noTemplateCurlyInString: 画面に出すコードの文字列
  "  const key = `棚札:${code}`;",
  "  const saved = widths[key];",
  "  if (saved !== undefined) { return saved; }",
  "  const width = calc(code);",
  "  widths[key] = width;",
  "  return width;",
  "};",
];

export default function WidthsTrace({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.0, 0.8, 0.8, 0.8, 1.0, 1.0, 1.2]);
  return (
    <WidthsCanvas>
      <CodePane
        lines={lines}
        x={24}
        y={257}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: -0.3, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [6] },
          { at: beats[5].start, lines: [7] },
          { at: beats[6].start, lines: [5] },
        ]}
        underlines={[
          { line: 1, text: "widths", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 2, text: "code", color: pink, from: beats[1].start, to: beats[2].start },
          { line: 4, text: "widths[key]", color: blue, from: beats[3].start, to: beats[4].start },
          { line: 6, text: "calc(code)", color: violet, from: beats[4].start, to: beats[5].start },
          { line: 7, text: "widths[key]", color: blue, from: beats[5].start, to: beats[6].start },
          { line: 5, text: "return saved", color: pink, from: beats[6].start },
        ]}
      />
      <WidthsDiagram
        frame={progress(0, 0.2, 0.7)}
        header={progress(1, 0.1, 0.5)}
        headerSecond={progress(6, 0.1, 0.7)}
        code={progress(1, 0.2, 0.6)}
        keyRow={progress(2, 0.2, 0.6)}
        saved={progress(3, 0.2, 0.6)}
        savedSecond={progress(6, 0.2, 0.8)}
        savedFocus={progress(6, 0.7, 1.0)}
        card={progress(5, 0.2, 0.8)}
        calcResult={progress(4, 0.3, 0.8)}
        calcFade={progress(6, 0.1, 0.6)}
      />
    </WidthsCanvas>
  );
}
