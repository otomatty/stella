// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、控えは配列 slips に入っています。」2 行目を明るくし、this.slips に青の下線。図に青の札 slips、配列の枠、青の矢印、カード (collected: false) を出す。
// 1 「find で、控え番号が一致する要素を探します。」3 行目を明るくし、entry.code === code にピンクの下線。カードの code: 12 をピンクの枠で強調。
// 2 「番号 12 が見つかると、slip にその控えが入ります。」2 行目の slip に紫の下線。図に紫の札 slip と、同じカードへの紫の矢印。
// 3 「控えが無いときは、ここで undefined を返します。」5 行目を明るくし、return undefined に下線。図は変えない。
// 4 「見つけた控えの collected を true にします。」6 行目を明るくし、slip.collected = true に下線。カードの collected が false から true。
// 5 「配列の中の同じ控えにも、受け取り済みの印が残ります。」青の矢印をピンクで強調。カードの collected: true をピンクの枠で囲む。
// 6 「最後に、控えに記録された棚 B2 を返します。」7 行目を明るくし、slip.shelf に紫の下線。戻り値のマスに "B2"。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,976,?]、1 行 45px)
// 0: 青の札 [1060,230,200,60]、配列の枠 [1060,310,108,100]、カード [1480,290,400,170]。
// 2: 紫の札 [1480,560,160,60]、紫の矢印 (札の上から [1580,552] → カード下 [1580,468])。
// 5: collected の枠 [1490,402,380,48]。
// 6: 紫の見出し 戻り値 [1060,720,200,60]、値のマス [1290,712,200,76]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { SlipCanvas, SlipDiagram, blue, pink, useMotionTime, violet } from "./slip-parts";

export const lines = [
  "  collectSlip(code: number): string | undefined {",
  "    const slip = this.slips.find(",
  "      (entry) => entry.code === code,",
  "    );",
  "    if (slip === undefined) return undefined;",
  "    slip.collected = true;",
  "    return slip.shelf;",
  "  }",
];

export default function SlipMarkFound({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.2, 1.0, 1.2, 1.0, 1.2, 1.5, 1.2]);
  return (
    <SlipCanvas>
      <CodePane
        lines={lines}
        x={24}
        y={300}
        width={976}
        fontSize={30}
        time={time}
        lit={[
          { at: -0.3, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [5] },
          { at: beats[5].start, lines: [5] },
          { at: beats[6].start, lines: [6] },
        ]}
        underlines={[
          { line: 1, text: "this.slips", color: blue, from: beats[0].start, to: beats[1].start },
          {
            line: 2,
            text: "entry.code === code",
            color: pink,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 1, text: "slip", color: violet, from: beats[2].start, to: beats[3].start },
          {
            line: 4,
            text: "return undefined",
            color: pink,
            from: beats[3].start,
            to: beats[4].start,
          },
          {
            line: 5,
            text: "slip.collected = true",
            color: pink,
            from: beats[4].start,
            to: beats[6].start,
          },
          { line: 6, text: "slip.shelf", color: violet, from: beats[6].start },
        ]}
      />
      <SlipDiagram
        blueShow={progress(0, 0.2, 0.7)}
        codeFrame={progress(1, 0.3, 0.7) * (1 - progress(2, 0, 0.3))}
        violetChip={progress(2, 0.2, 0.6)}
        violetToCard={progress(2, 0.5, 0.9)}
        collected={progress(4, 0.4, 0.8)}
        blueGlow={progress(5, 0.1, 0.5)}
        collectedFrame={progress(5, 0.4, 0.8)}
        resultShow={progress(6, 0.2, 0.5)}
        resultValue={progress(6, 0.5, 0.9)}
      />
    </SlipCanvas>
  );
}
