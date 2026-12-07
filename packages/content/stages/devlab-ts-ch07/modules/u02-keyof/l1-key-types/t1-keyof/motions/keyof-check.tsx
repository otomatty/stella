// 文と動きの対応 (左にコード、右に図)
// 0 「BookKey の型の変数に、"title" を入れます。」2 行目を明るくし、"title" にピンクの下線。入れる札 "title" が下に出る。
// 1 「"title" は四つの名前のひとつなので、そのまま入ります。」札が上の "title" へ上がり、ピンクの輪が付く。
// 2 「本にない "isbn" を入れると、コンパイルエラーになります。」3 行目を明るくし、"isbn" の札が途中で止まりピンクの ✕ が付く。
// 3 「項目名の型は、この四つの名前だけを受け取ります。」BookKey の札をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,250]、1 行 39px)
// 0: 型の札 BookKey [1044,200,832,190]、"title" の札 [1266,565,170,80]。
// 1: "title" の札 [1266,295,170,80] に輪。
// 2: "isbn" の札 [1066,470,170,80]、✕ [1136,470,60,60]。
// 3: 囲み [1036,192,848,206]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardFrame,
  Canvas,
  Mono,
  NameChip,
  ink,
  pink,
  slotX,
  useMotionTime,
  violet,
  white,
} from "./keyof-parts";

const lines = [
  "type BookKey = keyof Book;",
  'const first: BookKey = "title";',
  'const other: BookKey = "isbn";',
];
const cardY = 200;
const chipCy = cardY + 95;

export default function KeyofCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 1.2, 1.4, 1.0]);
  const give = progress(0);
  const up = progress(1, 0, 0.7);
  const ring = progress(1, 0.5, 0.9);
  const bad = progress(2, 0, 0.7);
  const cross = progress(2, 0.6, 1.0);
  const frame = progress(3);
  const titleY = 605 + (chipCy - 605) * up;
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
          { at: beats[0].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [0] },
        ]}
        underlines={[
          { line: 1, text: '"title"', color: pink, from: beats[0].start, to: beats[2].start },
          { line: 2, text: '"isbn"', color: pink, from: beats[2].start, to: beats[3].start },
        ]}
      />
      <CardFrame y={cardY} color={violet} name="BookKey" glow={frame} />
      {[0, 1, 2, 3].map((i) => (
        <NameChip key={i} index={i} cy={chipCy} ring={i === 1 ? ring : 0} />
      ))}
      {[0, 1, 2].map((i) => (
        <Mono key={i} x={slotX(i) + 185} y={chipCy} size={34} fill={violet} anchor="middle">
          |
        </Mono>
      ))}
      <g opacity={give}>
        <NameChip index={1} cy={titleY} color={ink} />
      </g>
      <g opacity={bad}>
        <NameChip index={0} label="isbn" cy={610 - 80 * bad} color={ink} />
      </g>
      <g
        opacity={cross}
        transform={`translate(${slotX(0) + 185} ${470}) scale(${0.9 + 0.1 * cross})`}
      >
        <circle r={30} fill={pink} />
        <path
          d="M-12 -12 L12 12 M12 -12 L-12 12"
          stroke={white}
          strokeWidth={6}
          strokeLinecap="round"
        />
      </g>
    </Canvas>
  );
}
