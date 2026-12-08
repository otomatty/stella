// 文と動きの対応 (左にコード、右に値の札)
// 0 「コードでは、入会申込は引数 draft です。」5 行目を明るくし、draft に青の下線。青の値のパネルに札 4 つと、id のピンクの破線の跡。
// 1 「型は Omit で、番号の枠を除いてあります。」5 行目の Omit<Member, "id"> にすみれ色の下線。id の跡にピンクの枠。
// 2 「番号は、別の引数 id で受け取ります。」6 行目を明るくし、id: number にピンクの下線。パネルの間にピンクの札「id: 7」が出る。
// 3 「返す値には、スプレッド構文で申込の項目を写します。」7 行目の ...draft に青の下線。すみれ色の戻り値のパネルが出て、札 4 つが写る。
// 4 「そのあとに、番号 id を書き足します。」7 行目の id にピンクの下線。ピンクの札が id の位置へ入る。
// 5 「5 つそろうので、戻り値は Member として返せます。」6 行目の Member にすみれ色の下線。間にすみれ色の札「5 つそろった」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,230,976,407]、1 行 39px)
// 0: 上のパネル [1044,200,832,220] に札 4 つと id の跡 [1068,262,250,60]。
// 2: ピンクの札 [1068,427,250,60]。
// 3: 下のパネル [1044,490,832,220] に札 4 つ (id の位置 [1068,552,250,60] は空)。
// 4: 下の id の札 [1068,552,250,60]。
// 5: 札「5 つそろった」 [1204,430,512,52]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  blue,
  bottomY,
  Canvas,
  type Key,
  Panel,
  pink,
  Ring,
  TypeTag,
  topY,
  useMotionTime,
  ValueTag,
  violet,
} from "./restore-parts";

const lines = [
  "type Member = { id: number; fullName: string; pin: string;",
  "  phone: string; joinedOn: string };",
  'const form = { fullName: "山田", pin: "4821",',
  '  phone: "0120", joinedOn: "4月" };',
  'function register(draft: Omit<Member, "id">,',
  "  id: number): Member {",
  "  return { ...draft, id };",
  "}",
  "console.log(register(form, 7));",
];
const rest: Key[] = ["fullName", "pin", "phone", "joinedOn"];

export default function RestoreAddId({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.0, 1.2, 1.2, 1.4, 1.4, 1.0]);
  const top = progress(0, 0.3, 0.8);
  const ring = progress(1, 0.2, 0.5) * (1 - progress(2, 0, 0.3));
  const idIn = progress(2, 0.3, 0.8);
  const bottom = progress(3, 0.3, 0.8);
  const copy = progress(3, 0.6, 1.4);
  const addId = progress(4, 0.3, 1.2);
  const same = progress(5, 0.1, 0.5);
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
          { at: beats[0].start, lines: [4] },
          { at: beats[2].start, lines: [5] },
          { at: beats[3].start, lines: [6] },
          { at: beats[5].start, lines: [5] },
        ]}
        underlines={[
          { line: 4, text: "draft", color: blue, from: beats[0].start, to: beats[1].start },
          {
            line: 4,
            text: 'Omit<Member, "id">',
            color: violet,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 5, text: "id: number", color: pink, from: beats[2].start, to: beats[3].start },
          { line: 6, text: "...draft", color: blue, from: beats[3].start, to: beats[4].start },
          { line: 6, text: "id", color: pink, from: beats[4].start, to: beats[5].start },
          { line: 5, text: "Member", color: violet, from: beats[5].start },
        ]}
      />
      <Panel top={topY} title="値 draft" color={blue} opacity={top} />
      {rest.map((name) => (
        <ValueTag key={name} name={name} top={topY} opacity={top} />
      ))}
      <TypeTag name="id" top={topY} opacity={top} ghost />
      <Ring name="id" top={topY} opacity={ring} />
      <Panel top={bottomY} title="戻り値 Member" color={violet} opacity={bottom} />
      {rest.map((name) => (
        <ValueTag
          key={name}
          name={name}
          top={bottomY}
          fromTop={topY}
          move={copy}
          opacity={copy > 0 ? 1 : 0}
        />
      ))}
      <ValueTag name="id" top={bottomY} fromY={427} move={addId} opacity={idIn} accent />
      <Banner text="5 つそろった" color={violet} opacity={same} />
    </Canvas>
  );
}
