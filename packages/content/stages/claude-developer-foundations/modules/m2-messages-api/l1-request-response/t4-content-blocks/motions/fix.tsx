// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、応答は response.content で、ブロックの配列です。」 1 行目を明るくする。図の content の枠と 3 つのブロックが出る。
// (term の文「配列の要素を、コンテンツブロックと呼びます。」は beats に入らない。絵は 0 のまま。)
// 1 「ブロックの種類は、type で決まります。」 2 行目を明るくし、block.type に下線。図の type の札を 3 つ同時に囲む。
// 2 「type が text のブロックだけを、選びます。」 2 行目のまま、"text" に青の下線。1 つ目 (thinking) が薄くなる。
// 3 「選んだブロックから、text を取り出します。」 3 行目を明るくし、block.text に青の下線。2 つの青いブロックの文を囲む。
// 4 「取り出した文を、つなぎます。」 4 行目を明るくする。つないだ 1 本の帯が出る。
// 5 「画面には、返事の文が両方とも出ました。」 1 行目を明るくし、画面に文が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  BlockCard,
  pink,
  blue,
  ContentFrame,
  Diagram,
  StaffScreen,
  useBeatProgress,
  useSeconds,
  widthOf,
  appear,
} from "./lib/parts";

const lines = [
  "const text = response.content",
  '  .filter((block) => block.type === "text")',
  "  .map((block) => block.text)",
  '  .join("");',
];
const JOINED = "期限は金曜です。返送先は窓口です。";

export default function Fix({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  const p0 = progress(0);
  const typeRing = progress(1, 0.3) * (1 - progress(2, 0.3));
  const dropped = progress(2, 0.4, 0.2);
  const bodyRing = progress(3, 0.3) * (1 - progress(4, 0.3));
  const strip = progress(4, 0.4, 0.2);
  const shown = progress(5, 0.4, 0.1);
  const stripW = widthOf(JOINED, 30) + 40;
  return (
    <Diagram>
      <CodePane
        lines={lines}
        x={24}
        y={380}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[3].start, lines: [2] },
          { at: beats[4].start, lines: [3] },
          { at: beats[5].start, lines: [0] },
        ]}
        underlines={[
          { line: 1, text: "block.type", color: pink, from: beats[1].start, to: beats[2].start },
          { line: 1, text: '"text"', color: blue, from: beats[2].start },
          { line: 2, text: "block.text", color: blue, from: beats[3].start },
        ]}
      />
      <ContentFrame show={p0} y1={600} />
      <BlockCard index={0} geom={g(0)} show={p0} dim={dropped} ring={typeRing} />
      <BlockCard index={1} geom={g(1)} show={p0} ring={typeRing} bodyRing={bodyRing} />
      <BlockCard index={2} geom={g(2)} show={p0} ring={typeRing} bodyRing={bodyRing} />
      <g opacity={strip} transform={appear(1460, 640, strip)}>
        <rect x={1060} y={618} width={stripW} height={50} rx={12} fill={blue} />
        <text x={1080} y={654} fontSize={30} fontWeight={600} fill="#FFFFFF">
          {JOINED}
        </text>
      </g>
      <StaffScreen
        y={700}
        h={250}
        lines={[{ text: JOINED, show: shown, color: blue }]}
      />
    </Diagram>
  );
}

function g(i: number) {
  return { x: 1060, y: 220 + i * 120, w: 800, h: 100, font: 34 };
}
