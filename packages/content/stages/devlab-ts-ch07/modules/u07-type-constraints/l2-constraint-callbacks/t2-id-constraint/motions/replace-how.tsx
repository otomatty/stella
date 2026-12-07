// 文と動きの対応 (左にコード 9 行、右に items・T・id・patch・戻り値の 5 枚の枠。T は紫、型の名前は灰色、ピンクは強調)
// 0 「コードでは、本の一覧は引数 items で、要素の型は型変数 T です。」2 行目を明るくし、T[] に紫の下線。items の枠に紫の「T」の札が 3 枚並ぶ。
// 1 「T には、extends で、id を持つ型という条件を付けます。」1 行目を明るくし、extends { id: number } に紫の下線。
//   T の枠に紫の「T」、文字「extends」、灰色の「{ id: number }」が出る。
// 2 「引数 id は、直す本の番号です。」3 行目を明るくし、id に青の下線。id の枠に灰色の「number」の札が出る。
// 3 「引数 patch は、Partial に T を渡した型です。」4 行目を明るくし、Partial<T> に紫の下線。
//   patch の枠に紫の「Partial<T>」の札が出て、ピンクの枠で囲まれる。
// 4 「T の項目を、一部だけ持つ型になります。」札の右に「一部の項目だけ」が出る。ピンクの枠は消える。
// 5 「番号が合う本だけを、patch で上書きします。」6〜8 行目を明るくし、...patch に紫の下線。戻り値の枠に紫の「T」が 3 枚並び、2 枚目がピンクの枠で囲まれる。
// 6 「戻り値は、T の新しい配列です。」5 行目を明るくし、T[] に紫の下線。戻り値の枠の右に「新しい配列」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,1000,324]、1 行 36px)
// 0: items の枠 [1056,130,820,140]、札 [1080,185,130,70]・[1240,185,130,70]・[1400,185,130,70]。
// 1: T の枠 [1056,290,820,140]、札 [1080,345,130,70]、extends [1250,350,130,60]、条件の札 [1400,345,440,70]。
// 2: id の枠 [1056,450,820,140]、札 [1080,505,260,70]。
// 3: patch の枠 [1056,610,820,140]、札 [1080,665,360,70]、ピンクの枠 [1070,655,380,90]。
// 4: 「一部の項目だけ」 [1470,665,380,70]。
// 5: 戻り値の枠 [1056,770,820,140]、札 [1080,825,130,70]・[1240,825,130,70]・[1400,825,130,70]、ピンクの枠 [1230,815,150,90]。
// 6: 「新しい配列」 [1580,830,260,60]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blue, Canvas, Card, grey, Tile, useMotionTime, violet } from "./replace-parts";

const lines = [
  "function replaceById<T extends { id: number }>(",
  "  items: readonly T[],",
  "  id: number,",
  "  patch: Partial<T>,",
  "): T[] {",
  "  return items.map((item) =>",
  "    item.id === id ? { ...item, ...patch } : item,",
  "  );",
  "}",
];

export default function ReplaceHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [3.4, 3.2, 2.4, 3.0, 2.6, 3.2, 2.4]);
  const itemsCard = progress(0, 0.3, 0.8);
  const tiles = [progress(0, 0.6, 1.0), progress(0, 0.8, 1.2), progress(0, 1.0, 1.4)];
  const tCard = progress(1, 0.3, 0.8);
  const condition = progress(1, 0.9, 1.5);
  const idCard = progress(2, 0.3, 0.8);
  const patchCard = progress(3, 0.3, 0.8);
  const patchTile = progress(3, 1.0, 1.6);
  const patchFrame = progress(3, 1.4, 2.0) * (1 - progress(4, 0, 0.3));
  const partOnly = progress(4, 0.3, 0.9);
  const outCard = progress(5, 0.3, 0.8);
  const outTiles = [progress(5, 0.7, 1.1), progress(5, 0.9, 1.3), progress(5, 1.1, 1.5)];
  const outFrame = progress(5, 1.6, 2.2);
  const fresh = progress(6, 0.3, 0.9);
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
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [3] },
          { at: beats[5].start, lines: [5, 6, 7] },
          { at: beats[6].start, lines: [4] },
        ]}
        underlines={[
          { line: 1, text: "T[]", color: violet, from: beats[0].start + 0.3, to: beats[1].start },
          {
            line: 0,
            text: "extends { id: number }",
            color: violet,
            from: beats[1].start + 0.3,
            to: beats[2].start,
          },
          { line: 2, text: "id", color: blue, from: beats[2].start + 0.3, to: beats[3].start },
          {
            line: 3,
            text: "Partial<T>",
            color: violet,
            from: beats[3].start + 0.3,
            to: beats[5].start,
          },
          {
            line: 6,
            text: "...patch",
            color: violet,
            from: beats[5].start + 0.3,
            to: beats[6].start,
          },
          { line: 4, text: "T[]", color: violet, from: beats[6].start + 0.3 },
        ]}
      />
      <Card x={1056} y={130} width={820} height={140} title="items" opacity={itemsCard} />
      <Tile x={1080} y={196} width={130} height={64} label="T" tone="violet" opacity={tiles[0]} />
      <Tile x={1240} y={196} width={130} height={64} label="T" tone="violet" opacity={tiles[1]} />
      <Tile x={1400} y={196} width={130} height={64} label="T" tone="violet" opacity={tiles[2]} />
      <Card x={1056} y={290} width={820} height={140} title="T" opacity={tCard} />
      <Tile x={1080} y={356} width={130} height={64} label="T" tone="violet" opacity={tCard} />
      <text
        x={1315}
        y={388}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="'JetBrains Mono', 'Noto Sans JP'"
        fontWeight={700}
        fontSize={34}
        fill={grey}
        opacity={condition}
        style={{ fontVariantLigatures: "none" }}
      >
        extends
      </text>
      <Tile
        x={1400}
        y={356}
        width={440}
        height={64}
        fontSize={34}
        label="{ id: number }"
        tone="grey"
        opacity={condition}
      />
      <Card x={1056} y={450} width={820} height={140} title="id" opacity={idCard} />
      <Tile x={1080} y={516} width={260} height={64} label="number" tone="grey" opacity={idCard} />
      <Card x={1056} y={610} width={820} height={140} title="patch" opacity={patchCard} />
      <Tile
        x={1080}
        y={676}
        width={360}
        height={64}
        label="Partial<T>"
        tone="violet"
        opacity={patchTile}
        frame={patchFrame}
      />
      <text
        x={1660}
        y={708}
        textAnchor="middle"
        dominantBaseline="central"
        fontWeight={700}
        fontSize={32}
        fill={grey}
        opacity={partOnly}
      >
        一部の項目だけ
      </text>
      <Card x={1056} y={770} width={820} height={140} title="戻り値" opacity={outCard} />
      <Tile
        x={1080}
        y={836}
        width={130}
        height={64}
        label="T"
        tone="violet"
        opacity={outTiles[0]}
      />
      <Tile
        x={1240}
        y={836}
        width={130}
        height={64}
        label="T"
        tone="violet"
        opacity={outTiles[1]}
        frame={outFrame}
      />
      <Tile
        x={1400}
        y={836}
        width={130}
        height={64}
        label="T"
        tone="violet"
        opacity={outTiles[2]}
      />
      <text
        x={1710}
        y={868}
        textAnchor="middle"
        dominantBaseline="central"
        fontWeight={700}
        fontSize={32}
        fill={grey}
        opacity={fresh}
      >
        新しい配列
      </text>
    </Canvas>
  );
}
