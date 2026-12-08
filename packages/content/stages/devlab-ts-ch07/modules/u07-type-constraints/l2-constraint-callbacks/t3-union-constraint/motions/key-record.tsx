// 文と動きの対応 (左にコード 3 行、右に K の枠と KindCount の枠。K と K に決まった型は紫、string・number は灰色、渡す値は青、ピンクは強調)
// 0 「型変数を文字列に限ると、Record のキーに使えます。」1 行目を明るくし、extends string に灰色の下線。K の枠に紫の「K」「extends」灰色の「string」が出る。
// 1 「Record は、キーが K で、値が number のオブジェクトの型を作ります。」2 行目を明るくし、Record<K, number> に紫の下線。KindCount の枠に「K : number」の 1 行が出る。
// 2 「Partial で包むと、すべての項目がオプションになります。」2 行目の Partial に下線。K の右にピンクの「?」が出る。
// 3 「K を小説と詩にすると、小説だけを持つ値も作れます。」3 行目を明るくする。「K」の行が 2 行に変わる。小説に青い「3」、詩は破線の空き。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,1000,128]、1 行 36px)
// 0: K の枠 [1056,130,820,190]、K [1080,210,110,80]、string [1380,210,190,80]。
// 1: KindCount の枠 [1056,360,820,300]、K [1080,440,130,80]、number [1330,440,190,80]。
// 2: ? [1220,440,40,80]。
// 3: 小説 [1080,430,180,80]・3 [1355,430,120,80]、詩 [1080,540,180,80]・破線 [1355,540,190,80]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Canvas, Card, grey, pink, Sign, Tile, useMotionTime, violet } from "./union-parts";

const lines = [
  "type KindCount<K extends string> =",
  "  Partial<Record<K, number>>;",
  'const counts: KindCount<"小説" | "詩"> = { 小説: 3 };',
];

function Optional({ x, y, opacity }: { x: number; y: number; opacity: number }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily="'JetBrains Mono', 'Noto Sans JP'"
      fontWeight={700}
      fontSize={48}
      fill={pink}
      opacity={opacity}
    >
      ?
    </text>
  );
}

export default function KeyRecord({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [3.2, 4.6, 3.4, 4.2]);
  const kCard = progress(0, 0.3, 0.8);
  const kParts = progress(0, 0.9, 1.4);
  const objCard = progress(1, 0.3, 0.8);
  const row = progress(1, 0.9, 1.5);
  const optional = progress(2, 0.5, 1.0);
  const split = progress(3, 0.3, 0.9);
  const detail = progress(3, 0.8, 1.4);
  const generic = row * (1 - split);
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
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[3].start, lines: [2] },
        ]}
        underlines={[
          {
            line: 0,
            text: "extends string",
            color: grey,
            from: beats[0].start + 0.8,
            to: beats[1].start,
          },
          {
            line: 1,
            text: "Record<K, number>",
            color: violet,
            from: beats[1].start + 0.6,
            to: beats[2].start,
          },
          {
            line: 1,
            text: "Partial",
            color: violet,
            from: beats[2].start + 0.3,
            to: beats[3].start,
          },
        ]}
      />
      <Card x={1056} y={130} width={820} height={190} title="K" opacity={kCard} />
      <Tile x={1080} y={210} width={110} label="K" tone="violet" opacity={kCard} />
      <text
        x={1215}
        y={250}
        dominantBaseline="central"
        fontFamily="'JetBrains Mono', 'Noto Sans JP'"
        fontWeight={700}
        fontSize={34}
        opacity={kParts}
        style={{ fontVariantLigatures: "none" }}
      >
        extends
      </text>
      <Tile x={1380} y={210} width={190} label="string" tone="grey" opacity={kParts} />
      <Card x={1056} y={360} width={820} height={300} title="KindCount" opacity={objCard} />
      <Tile x={1080} y={440} width={130} label="K" tone="violet" opacity={generic} />
      <Optional x={1236} y={482} opacity={optional * (1 - split)} />
      <Sign x={1290} y={480} label=":" opacity={generic} />
      <Tile x={1330} y={440} width={190} label="number" tone="grey" opacity={generic} />
      <Tile x={1080} y={430} width={180} label="小説" tone="violet" jp opacity={split} />
      <Optional x={1286} y={472} opacity={split} />
      <Sign x={1330} y={470} label=":" opacity={split} />
      <Tile x={1355} y={430} width={120} label="3" tone="blue" opacity={detail} />
      <Tile
        x={1355}
        y={430}
        width={190}
        label="number"
        tone="grey"
        opacity={split * (1 - detail)}
      />
      <Tile x={1080} y={540} width={180} label="詩" tone="violet" jp opacity={split} />
      <Optional x={1286} y={582} opacity={split} />
      <Sign x={1330} y={580} label=":" opacity={split} />
      <Tile
        x={1355}
        y={540}
        width={190}
        label="number"
        tone="grey"
        opacity={split * (1 - detail)}
      />
      <Tile x={1355} y={540} width={190} label="" tone="grey" dashed opacity={detail} />
    </Canvas>
  );
}
