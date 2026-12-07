// 文と動きの対応 (左にコード、右に図)。用語の文は無いので、すべての文が beats に入る。
// 0 「コードでは、仕分け棚は関数 shelveBy です。」1 行目を明るくする。図に関数の枠「shelveBy」が出る。
// 1 「型変数 T は、まとめる要素の型です。」1 行目の T に紫の下線。枠の題に「<」と紫の T と「>」が出る。
// 2 「items は、T の読み取り専用の配列です。」2 行目を明るくし、T に紫の下線。図に「items:」の行と紫の「readonly T[]」が出る。
// 3 「keyFn は、要素から見出しの文字列を返す関数です。」3 行目を明るくし、T に紫、string に灰色の下線。
//   図に「keyFn:」の行と、紫の T から灰色の string へ向かう矢印が出る。
// 4 「戻り値は、見出しごとに T の配列を持つ Record です。」4 行目を明るくし、string に灰色、T[] に紫の下線。
//   図に「戻り値:」の行と、灰色の string・紫の T[] が出る。下に「見出し」「段の中の配列」の注。
// 5 「関数の中では、要素を 1 つずつ、見出しの段へ足します。」6 行目 (コメント) を明るくする。「戻り値:」の 2 つの欄をピンクの枠で囲む。
// 6 「足し終えた shelves を返します。」7 行目を明るくする。ピンクの枠が「戻り値:」の行全体へ広がる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,282,976,416]、1 行 45px)
// 0: 枠 [1060,170,780,560]、「shelveBy」 [1090,245,230,50]。
// 1: 0 に「<」 [1330,245,30,50]、T の欄 [1370,213,110,64]、「>」 [1490,245,30,50]。
// 2: 1 に「items:」 [1090,340,150,50]、欄「readonly T[]」 [1260,333,300,64]。
// 3: 2 に「keyFn:」 [1090,460,150,50]、T の欄 [1260,453,100,64]、矢印 [1380,485,80,36]、string の欄 [1480,453,170,64]。
// 4: 3 に「戻り値:」 [1090,580,170,50]、string の欄 [1280,573,170,64]、T[] の欄 [1480,573,150,64]、注 [1290,660,150,30]・[1480,660,280,30]。
// 5: 4 に枠 [1266,559,378,92]。
// 6: 5 の枠が [1072,559,572,92] へ広がる。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  appear,
  darkGrey,
  Diagram,
  easeOut,
  Frame,
  HArrow,
  Label,
  midGrey,
  SvgChip,
  useBeatProgress,
  useSeconds,
  violet,
} from "./shelf-parts";

const underlineGrey = "#A8A8B4";

const lines = [
  "function shelveBy<T>(",
  "  items: readonly T[],",
  "  keyFn: (item: T) => string,",
  "): Record<string, T[]> {",
  "  const shelves: Record<string, T[]> = {};",
  "  // 見出しの段へ item を足す",
  "  return shelves;",
  "}",
];

export default function ShelveByHow({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats, [2.4, 2.6, 2.6, 3.2, 3.4, 3.4, 2.6]);
  const x = 1060;
  const y = 170;
  const card = easeOut(progress(0, 0.2, 0.4));
  const brackets = easeOut(progress(1, 0.3, 0.4));
  const headT = easeOut(progress(1, 0.5, 0.3));
  const row1 = easeOut(progress(2, 0.3, 0.4));
  const row2 = easeOut(progress(3, 0.3, 0.4));
  const arrow = progress(3, 0.8, 0.5);
  const keyChip = easeOut(progress(3, 1.2, 0.3));
  const row3 = easeOut(progress(4, 0.3, 0.4));
  const outChips = easeOut(progress(4, 0.7, 0.3));
  const notes = easeOut(progress(4, 1.5, 0.4));
  const frame = easeOut(progress(5, 0.3, 0.3));
  const wide = easeOut(progress(6, 0.2, 0.4));
  const frameX = 1266 - wide * 194;
  const frameW = 378 + wide * 194;

  const lit = [
    { at: beats[0].start, lines: [0] },
    { at: beats[2].start, lines: [1] },
    { at: beats[3].start, lines: [2] },
    { at: beats[4].start, lines: [3] },
    { at: beats[5].start, lines: [5] },
    { at: beats[6].start, lines: [6] },
  ];

  return (
    <Diagram>
      <CodePane
        lines={lines}
        x={24}
        y={282}
        width={976}
        fontSize={30}
        time={time}
        lit={lit}
        underlines={[
          { line: 0, text: "T", color: violet, from: beats[1].start },
          { line: 1, text: "T", color: violet, from: beats[2].start },
          { line: 2, text: "T", color: violet, from: beats[3].start },
          { line: 2, text: "string", color: underlineGrey, from: beats[3].start },
          { line: 3, text: "string", color: underlineGrey, from: beats[4].start },
          { line: 3, text: "T[]", color: violet, from: beats[4].start },
        ]}
      />
      <g opacity={card} transform={appear(x + 390, y + 280, card)}>
        <rect
          x={x}
          y={y}
          width={780}
          height={560}
          rx={28}
          fill="#F1F1F4"
          stroke={midGrey}
          strokeWidth={6}
        />
        <Label x={x + 30} y={y + 75} size={48}>
          shelveBy
        </Label>
      </g>
      <g opacity={brackets}>
        <Label x={x + 270} y={y + 75} size={48}>
          {"<"}
        </Label>
        <Label x={x + 430} y={y + 75} size={48}>
          {">"}
        </Label>
      </g>
      <SvgChip x={x + 310} y={y + 43} width={110} label="T" color={violet} opacity={headT} />
      <g opacity={row1}>
        <Label x={x + 30} y={y + 200} size={40}>
          items:
        </Label>
        <SvgChip x={x + 200} y={y + 168} width={300} label="readonly T[]" color={violet} />
      </g>
      <g opacity={row2}>
        <Label x={x + 30} y={y + 320} size={40}>
          keyFn:
        </Label>
        <SvgChip x={x + 200} y={y + 288} width={100} label="T" color={violet} />
      </g>
      <HArrow x1={x + 320} x2={x + 400} y={y + 320} draw={arrow} />
      <SvgChip
        x={x + 420}
        y={y + 288}
        width={170}
        label="string"
        color={darkGrey}
        opacity={keyChip}
      />
      <g opacity={row3}>
        <Label x={x + 30} y={y + 440} size={40} jp>
          戻り値:
        </Label>
      </g>
      <SvgChip
        x={x + 220}
        y={y + 408}
        width={170}
        label="string"
        color={darkGrey}
        opacity={outChips}
      />
      <SvgChip x={x + 420} y={y + 408} width={150} label="T[]" color={violet} opacity={outChips} />
      <Label x={x + 305} y={y + 505} size={28} anchor="middle" jp opacity={notes} fill={darkGrey}>
        見出し
      </Label>
      <Label x={x + 495} y={y + 505} size={28} anchor="middle" jp opacity={notes} fill={darkGrey}>
        段の中の配列
      </Label>
      <Frame x={frameX} y={y + 389} width={frameW} height={92} opacity={frame} />
    </Diagram>
  );
}
