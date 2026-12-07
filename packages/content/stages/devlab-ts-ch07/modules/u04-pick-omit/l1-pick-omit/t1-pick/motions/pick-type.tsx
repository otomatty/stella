// 文と動きの対応 (左にコード、右に型の札)
// 0 「コードでは、会員の情報は Member 型で、項目が五つあります。」1・2 行目を明るくする。すみれ色の型のパネルに札 5 つが出る。
// 1 「貸出カードの型には、番号と氏名の枠だけを使います。」3 行目を明るくする。上の番号と氏名の札にピンクの枠。
//   下のすみれ色のパネルに、番号と氏名の札だけが出る。
// 2 「取り出す項目の名前は、縦棒でつないで書きます。」3 行目の "id" | "fullName" にすみれ色の下線を引く。
// 3 (term) 「Member から二つの項目を取り出した型は、Pick で書きます。」用語は beats に入らないので、2 の文が終わってから、
//   3 行目の Pick<Member, "id" | "fullName"> にすみれ色の下線を引く。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,152]、1 行 39px)
// 0: 上のパネル [1044,200,832,220] に札 5 つ。
// 1: 上の札 id [1068,262,250,60]・fullName [1334,262,250,60] がピンクの枠。下のパネル [1044,490,832,220] に札 2 つ。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  bottomY,
  Canvas,
  type Key,
  Panel,
  pink,
  TypeTag,
  topY,
  useMotionTime,
  violet,
} from "./pick-parts";

const lines = [
  "type Member = { id: number; fullName: string; pin: string;",
  "  phone: string; joinedOn: string };",
  'type LoanCard = Pick<Member, "id" | "fullName">;',
];
const all: Key[] = ["id", "fullName", "pin", "phone", "joinedOn"];
const picked: Key[] = ["id", "fullName"];

export default function PickType({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.4, 1.4, 1.2]);
  const top = progress(0, 0.3, 0.8);
  const bottom = progress(1, 0.3, 0.9);
  const frame = progress(1, 0.2, 0.6);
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
            text: '"id" | "fullName"',
            color: violet,
            from: beats[2].start,
            to: beats[2].end + 0.2,
          },
          {
            line: 2,
            text: 'Pick<Member, "id" | "fullName">',
            color: violet,
            from: beats[2].end + 0.3,
          },
        ]}
      />
      <Panel top={topY} title="型 Member" color={violet} opacity={top} />
      {all.map((name) => (
        <TypeTag key={name} name={name} top={topY} opacity={top} />
      ))}
      {picked.map((name, i) => (
        <rect
          key={name}
          x={1068 + i * 266 - 6}
          y={262 - 6}
          width={262}
          height={72}
          rx={18}
          fill="none"
          stroke={pink}
          strokeWidth={6}
          opacity={frame}
        />
      ))}
      <Panel
        top={bottomY}
        title='型 Pick<Member, "id" | "fullName">'
        color={violet}
        opacity={bottom}
      />
      {picked.map((name) => (
        <TypeTag key={name} name={name} top={bottomY} opacity={bottom} />
      ))}
    </Canvas>
  );
}
