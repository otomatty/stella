// 文と動きの対応 (左にコード、右に型の札)
// 0 「コードでは、本の情報は Book 型で、項目が四つあります。」1・2 行目を明るくする。紫の Book のパネルに札 4 つが出る。
// 1 「書名の項目は、Pick で取り出します。」3 行目を明るくし、Pick の部分に紫の下線。title の札に紫の輪が付き、ほかの 3 つは薄くなる。
//   下の左に紫のパネル (Pick の結果) が出て、title の札が 1 つ入る。
// 2 「所蔵数の項目は、別の型として書きます。」波かっこの部分にピンクの下線。下の右にピンクのパネルが出て、copies の札が入る。
// 3 「Pick の結果にも、アンパサンドでほかの型をつなげます。」& に黒の下線。二つのパネルの間に & が出る。
// 4 「つなぐと、書名と所蔵数が両方そろった型になります。」一番下に紫のパネルが出て、title と copies の札が並ぶ。
// 5 「この型に、Stocked と名前を付けます。」Stocked に紫の下線。一番下のパネルの題が Stocked になる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,125]、1 行 39px)
// 0: Book のパネル [1044,160,832,140]、札は y=226 から x=1068・1264・1460・1656、幅 188。
// 2: 中段の左 [1044,370,400,140]、右 [1500,370,376,140]。
// 3: & [1448,410,48,60]。
// 4: 下のパネル [1044,580,832,140]、札 [1068,646]・[1264,646]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Canvas, type Key, Panel, pink, TypeTag, useMotionTime, violet } from "./stock-parts";

const lines = [
  "type Book = { id: number; title: string;",
  "  author: string; pages: number };",
  'type Stocked = Pick<Book, "title"> & { copies: number };',
];
const bookKeys: Key[] = ["id", "title", "author", "pages"];
const ink = "#0E0E10";
const bookY = 160;
const midY = 370;
const lowY = 580;

export default function IntersectAdd({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.8, 1.2, 1.6, 1.8, 1.8, 1.4]);
  const book = progress(0, 0.3, 0.8);
  const dim = progress(1, 0.2, 0.6);
  const picked = progress(1, 0.5, 1.0);
  const extra = progress(2, 0.3, 0.9);
  const amp = progress(3, 0.2, 0.6);
  const joined = progress(4, 0.3, 0.9);
  const named = time >= beats[5].start;
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={260}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [2] },
        ]}
        underlines={[
          {
            line: 2,
            text: 'Pick<Book, "title">',
            color: violet,
            from: beats[1].start,
            to: beats[2].start,
          },
          {
            line: 2,
            text: "{ copies: number }",
            color: pink,
            from: beats[2].start,
            to: beats[3].start,
          },
          { line: 2, text: "&", color: ink, from: beats[3].start, to: beats[4].start },
          { line: 2, text: "Stocked", color: violet, from: beats[5].start },
        ]}
      />
      <Panel x={1044} y={bookY} width={832} title="型 Book" color={violet} opacity={book} />
      {bookKeys.map((name, i) => (
        <TypeTag
          key={name}
          name={name}
          x={1068 + i * 196}
          y={bookY + 66}
          opacity={book * (name === "title" ? 1 : 1 - 0.7 * dim)}
          ring={name === "title" ? dim : 0}
        />
      ))}
      <Panel
        x={1044}
        y={midY}
        width={400}
        title='Pick<Book, "title">'
        color={violet}
        opacity={picked}
      />
      <TypeTag name="title" x={1068} y={midY + 66} opacity={picked} />
      <Panel
        x={1500}
        y={midY}
        width={376}
        title="{ copies: number }"
        color={pink}
        opacity={extra}
      />
      <TypeTag name="copies" x={1524} y={midY + 66} color={pink} opacity={extra} />
      <text
        x={1472}
        y={midY + 76}
        fontSize={56}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        opacity={amp}
      >
        &amp;
      </text>
      <Panel
        x={1044}
        y={lowY}
        width={832}
        title={named ? "型 Stocked" : "型"}
        color={violet}
        opacity={joined}
      />
      <TypeTag name="title" x={1068} y={lowY + 66} opacity={joined} />
      <TypeTag name="copies" x={1264} y={lowY + 66} color={pink} opacity={joined} />
    </Canvas>
  );
}
