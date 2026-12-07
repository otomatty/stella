// 文と動きの対応 (左にコード 8 行、右に items・fn・戻り値の 3 枚の枠。T は紫、number は灰色、ピンクは強調)
// 0 「コードでは、一覧は、引数 items で受けます。」2 行目を明るくする。items の枠が出る (中は破線の空き)。
// 1 「一覧の要素の型は、型変数 T です。」2 行目の T[] に紫の下線。枠の中に紫の「T」の札が 3 枚並ぶ。
// 2 「もう 1 つの引数 fn は、要素から数を取り出す関数です。」3 行目を明るくする。fn の枠、破線の入口、矢印、灰色の「number」の札が出る。
// 3 「fn の引数 item も、同じ T です。」3 行目の T に紫の下線。items の 1 枚目から紫の矢印が下りて、fn の入口が紫の「T」になる。
// 4 「fn が返した数を足して、合計を返します。」5〜7 行目を明るくする。number から矢印が下りて、戻り値の枠に「number」の札が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,1000,344]、1 行 36px)
// 0: items の枠 [1056,180,820,210]。
// 1: T の札 [1080,290,150,80]・[1260,290,150,80]・[1440,290,150,80]。
// 2: fn の枠 [1056,450,820,210]、入口 [1080,530,150,80]、number [1330,530,260,80]。
// 3: 矢印 [1155,370,16,160]、入口の T [1080,530,150,80]。
// 4: 矢印 [1460,610,16,100]、戻り値の枠 [1056,710,820,150]、number [1330,772,260,64]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Canvas, Card, HArrow, Tile, useMotionTime, VArrow, violet } from "./callback-parts";

const lines = [
  "function totalBy<T>(",
  "  items: readonly T[],",
  "  fn: (item: T) => number,",
  "): number {",
  "  let sum = 0;",
  "  for (const item of items) sum += fn(item);",
  "  return sum;",
  "}",
];

export default function TotalByHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.4, 2.0, 3.4, 2.2, 2.6]);
  const itemsCard = progress(0, 0.3, 0.8);
  const tiles = [progress(1, 0.3, 0.7), progress(1, 0.5, 0.9), progress(1, 0.7, 1.1)];
  const fnCard = progress(2, 0.3, 0.8);
  const fnParts = progress(2, 0.9, 1.5);
  const link = progress(3, 0.3, 1.0);
  const entry = progress(3, 0.8, 1.2);
  const down = progress(4, 0.2, 0.8);
  const result = progress(4, 0.7, 1.2);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={300}
        width={1000}
        fontSize={24}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [2] },
          { at: beats[4].start, lines: [4, 5, 6] },
        ]}
        underlines={[
          { line: 1, text: "T[]", color: violet, from: beats[1].start + 0.3, to: beats[2].start },
          { line: 2, text: "T", color: violet, from: beats[3].start + 0.3 },
        ]}
      />
      <Card x={1056} y={180} width={820} height={210} title="items" opacity={itemsCard} />
      <Tile x={1080} y={290} width={150} label="T" tone="violet" opacity={tiles[0]} />
      <Tile x={1260} y={290} width={150} label="T" tone="violet" opacity={tiles[1]} />
      <Tile x={1440} y={290} width={150} label="T" tone="violet" opacity={tiles[2]} />
      <Card
        x={1056}
        y={450}
        width={820}
        height={210}
        title="fn"
        note="要素から数を返す"
        opacity={fnCard}
      />
      <Tile
        x={1080}
        y={530}
        width={150}
        label=""
        tone="violet"
        dashed
        opacity={fnParts * (1 - entry)}
      />
      <Tile x={1080} y={530} width={150} label="T" tone="violet" opacity={entry} />
      <HArrow x1={1250} x2={1310} y={570} draw={fnParts} color={violet} />
      <Tile x={1330} y={530} width={260} label="number" tone="grey" opacity={fnParts} />
      <VArrow x={1155} y1={372} y2={524} draw={link} color={violet} />
      <VArrow x={1460} y1={612} y2={766} draw={down} color="#0E0E10" />
      <Card x={1056} y={710} width={820} height={150} title="戻り値" opacity={result} />
      <Tile x={1330} y={772} width={260} height={64} label="number" tone="grey" opacity={result} />
    </Canvas>
  );
}
