// 文と動きの対応 (左にコード 6 行、右に枠とカタログ)
// 0 「いまは、50 個のツールの定義が、最初から枠に入っています。」紫の大きな札。
// 1 「まず、検索のための道具を、1 つ入れます。」2〜3 行目を明るくし、紫の枠の札「tool_search_tool_regex」が出る。
// 2 「次に、定義に defer_loading を付けます。」5 行目を明るくする。紫の大きな札が小さくなり、右にカタログ (定義の札 4 つ)。
// 3 「Claude は、必要になったときに、この道具で定義を探します。」検索の道具からカタログへ矢印。
// 4 「見つかった定義だけが、枠に入ります。」カタログの search_files の札が枠に入る。
// (term の文「この仕組みを、ツール検索と呼びます。」は部品の beats に入らない。4 の文の終わりから検索の道具の札を囲む)
// 5 「枠の中は、検索の道具と使う定義だけです。」○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  Blk,
  colors,
  flight,
  Mark,
  progress,
  Stage,
  useBeats,
  useSeconds,
  Win,
} from "./lib/kit";

const LINES = [
  "tools=[",
  '    {"type": "tool_search_tool_regex_20251119",',
  '     "name": "tool_search_tool_regex"},',
  '    {"name": "search_files",',
  '     "defer_loading": True},',
  "]",
];
const CAT = { x: 1650, y: 250, w: 230, h: 440 };
const NAMES = [
  { k: "a", n: "search_files" },
  { k: "b", n: "…" },
  { k: "c", n: "…" },
  { k: "d", n: "…" },
];

export default function Search({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const all = progress(at(0), 0, 0.5);
  const shrink = progress(at(2), 0.1, 0.6);
  const tool = progress(at(1), 0.2, 0.4);
  const cat = progress(at(2), 0.3, 0.4);
  const link = progress(at(3), 0, 0.5);
  const fly = progress(at(4), 0, 0.8);
  const named = progress(at(4), 1, 0.3);
  const done = progress(at(5), 0, 0.4);
  const from = { x: CAT.x + 20, y: CAT.y + 25 };
  const to = { x: 1100, y: 340 };
  const arc = flight(from, to, fly, 70);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={300}
        width={976}
        time={time}
        lit={[
          { at: beats[1].start, lines: [1, 2] },
          { at: beats[2].start, lines: [3, 4] },
          { at: beats[3].start, lines: [] },
        ]}
        underlines={[
          {
            line: 4,
            text: "defer_loading",
            color: colors.violet,
            from: beats[2].start,
            to: beats[3].start,
          },
        ]}
      />
      <Win x={1080} y={150} w={520} h={760} title="コンテキスト">
        <Blk
          x={1100}
          y={175}
          w={480}
          h={470 - 394 * shrink}
          lines={shrink > 0.8 ? [""] : ["ツールの定義 50 個"]}
          fill={colors.violet}
          ink="white"
          amount={all}
          opacity={1 - progress(at(2), 0.5, 0.3)}
        />
        <Blk
          x={1100}
          y={175}
          w={480}
          h={80}
          lines={["tool_search_tool_regex"]}
          fill="white"
          ink={colors.violet}
          stroke={colors.violet}
          mono
          font={24}
          amount={tool}
          focus={named * (1 - done)}
        />
        {fly >= 1 ? (
          <Blk
            x={1100}
            y={340}
            w={480}
            h={80}
            lines={["search_files"]}
            fill={colors.violet}
            ink="white"
            mono
          />
        ) : null}
      </Win>
      <Win x={CAT.x} y={CAT.y} w={CAT.w} h={CAT.h} title="カタログ" amount={cat}>
        {NAMES.map(({ k, n }, i) => (
          <Blk
            key={k}
            x={CAT.x + 20}
            y={CAT.y + 25 + i * 100}
            w={190}
            h={76}
            lines={[n]}
            mono
            font={22}
            fill="white"
            ink={colors.violet}
            stroke={colors.violet}
            dashed
            opacity={cat * (i === 0 && fly > 0 ? 1 - fly : 1)}
          />
        ))}
      </Win>
      <Arrow
        from={{ x: 1590, y: 215 }}
        to={{ x: CAT.x - 8, y: CAT.y + 60 }}
        amount={link}
        color={colors.violet}
      />
      {fly > 0 && fly < 1 ? (
        <Blk
          x={arc.x}
          y={arc.y}
          w={190 + 290 * fly}
          h={80}
          lines={["search_files"]}
          fill={colors.violet}
          ink="white"
          mono
          font={22}
        />
      ) : null}
      <Mark kind="ok" x={1550} y={120} amount={done} />
    </Stage>
  );
}
