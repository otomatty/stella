// 文と動きの対応 (左にコード、右に値の札)
// 0 「コードでは、会員の情報は引数 member です。」3 行目を明るくし、member に青の下線。青の値のパネルに札 5 つが出る。
// 1 「スプレッドをやめて、残す項目を 1 つずつ書きます。」4 行目を return { に、7 行目を }; に書き換える。
//   すみれ色の戻り値のパネルが空で出る。
// 2 「番号と氏名を、member から取ります。」5 行目を書き入れる。id と fullName の札が下のパネルへ写る。
// 3 「電話と入会日も、同じように取ります。」6 行目を書き入れる。phone と joinedOn の札が下のパネルへ写る。
// 4 「pin は書かないので、新しい値に入りません。」4〜7 行目を明るくする。上の pin の札にピンクの枠。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,230,976,407]、1 行 39px)
// 0: 上のパネル [1044,200,832,220] に札 5 つ。
// 1: 下のパネル [1044,490,832,220]。
// 3: 下の札 4 つ (pin の位置 [1600,552,250,60] は空)。
// 4: 上の pin の札 [1600,262,250,60] がピンクの枠。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  bottomY,
  Canvas,
  type Key,
  Panel,
  pink,
  topY,
  useMotionTime,
  ValueTag,
  violet,
} from "./omit-parts";

const lines = [
  "type Member = { id: number; fullName: string; pin: string;",
  "  phone: string; joinedOn: string };",
  'function toCard(member: Member): Omit<Member, "pin"> {',
  "  return { ...member };",
  "",
  "",
  "",
  "}",
  "console.log(toCard(yamada));",
];
const all: Key[] = ["id", "fullName", "pin", "phone", "joinedOn"];

export default function OmitPickEach({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 1.0, 1.2, 1.2, 1.0]);
  const top = progress(0, 0.3, 0.8);
  const bottom = progress(1, 0.3, 0.8);
  const first = progress(2, 0.3, 1.0);
  const second = progress(3, 0.3, 1.0);
  const frame = progress(4, 0.2, 0.6);
  const moved = (name: Key) => (name === "id" || name === "fullName" ? first : second);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={230}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [3, 6] },
          { at: beats[2].start, lines: [4] },
          { at: beats[3].start, lines: [5] },
          { at: beats[4].start, lines: [3, 4, 5, 6] },
        ]}
        swaps={[
          { line: 3, to: "  return {", at: beats[1].start + 0.2 },
          { line: 6, to: "  };", at: beats[1].start + 0.2 },
          {
            line: 4,
            to: "    id: member.id, fullName: member.fullName,",
            at: beats[2].start + 0.2,
          },
          {
            line: 5,
            to: "    phone: member.phone, joinedOn: member.joinedOn,",
            at: beats[3].start + 0.2,
          },
        ]}
        underlines={[
          { line: 2, text: "member", color: blue, from: beats[0].start, to: beats[1].start },
        ]}
      />
      <Panel top={topY} title="値 member" color={blue} opacity={top} />
      {all.map((name) => (
        <ValueTag key={name} name={name} top={topY} opacity={top} />
      ))}
      <rect
        x={1600 - 6}
        y={262 - 6}
        width={262}
        height={72}
        rx={18}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={frame}
      />
      <Panel top={bottomY} title='戻り値 Omit<Member, "pin">' color={violet} opacity={bottom} />
      {all
        .filter((name) => name !== "pin")
        .map((name) => (
          <ValueTag
            key={name}
            name={name}
            top={bottomY}
            fromTop={topY}
            move={moved(name)}
            opacity={moved(name) > 0 ? 1 : 0}
          />
        ))}
    </Canvas>
  );
}
