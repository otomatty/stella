// 組を定員の大きい順に並べ替える。比較が 0 の 2 枚は元の順を保つ。
import { fadeAt, CodePane } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, INK, LINE, PINK, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";

const lines = [
  "const capacityByRoom = new Map<string, number>([",
  '  ["A1", 6], ["B2", 10], ["C3", 10],',
  "]);",
  "const ordered = [...capacityByRoom]",
  "  .sort((a, b) => b[1] - a[1]);",
  "console.log(ordered[0]?.[0]); // B2",
];

const cards = [
  { room: "A1", seats: "6", before: 0, after: 2, added: "追加 1 番目" },
  { room: "B2", seats: "10", before: 1, after: 0, added: "追加 2 番目" },
  { room: "C3", seats: "10", before: 2, after: 1, added: "追加 3 番目" },
];
const X0 = 1090;
const STEP = 260;
const smooth = (t: number) => t * t * (3 - 2 * t);

// 用語「安定ソート」の文はオーバーレイに渡るため、motion の添字は 0 から 4 の 5 文。
export default function RankCards({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (i: number) => fadeAt(time, beats[i].start, 0.55);
  const move = smooth(Math.min(1, Math.max(0, (time - beats[1].start) / 1.1)));
  const lit = [[3], [4], [4], [4], [5]];
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" aria-hidden="true">
      <CodePane
        x={48}
        y={250}
        width={976}
        time={time}
        lines={lines}
        lit={lit.map((ls, i) => ({ at: beats[i].start, lines: ls }))}
        underlines={[{ line: 4, text: "b[1] - a[1]", color: VIOLET, from: beats[1].start }]}
      />
      <g opacity={enter(0)}>
        <Text
          x={X0}
          y={330}
          size={34}
          fill="#5C5C66"
          weight={500}
          anchor="start"
          opacity={1 - move}
        >
          追加した順
        </Text>
        <Text x={X0} y={330} size={34} fill="#5C5C66" weight={500} anchor="start" opacity={move}>
          定員の大きい順
        </Text>
      </g>
      {cards.map((c) => {
        const x = X0 + STEP * (c.before + (c.after - c.before) * move);
        const first = c.room === "B2" ? enter(4) : 0;
        return (
          <g key={c.room} opacity={enter(0)}>
            <rect
              x={x}
              y={370}
              width={220}
              height={150}
              rx={18}
              fill="#fff"
              stroke={first > 0 ? PINK : LINE}
              strokeWidth={first > 0 ? 6 : 3}
            />
            <Text x={x + 110} y={438} size={48} fill={BLUE}>
              {c.room}
            </Text>
            <Text x={x + 110} y={496} size={44} fill={VIOLET}>
              {c.seats}
            </Text>
          </g>
        );
      })}
      <g opacity={enter(2)}>
        <rect
          x={X0 + STEP - 12}
          y={356}
          width={220 + STEP + 24}
          height={178}
          rx={26}
          fill="none"
          stroke={PINK}
          strokeWidth={4}
          strokeDasharray="14 10"
        />
        <Text x={X0 + STEP + 240} y={590} size={40} fill={PINK}>
          比較の結果は 0
        </Text>
      </g>
      <g opacity={enter(3)}>
        <Text x={X0 + STEP + 110} y={650} size={34} fill={INK} weight={500}>
          追加 2 番目
        </Text>
        <Text x={X0 + STEP * 2 + 110} y={650} size={34} fill={INK} weight={500}>
          追加 3 番目
        </Text>
        <Text x={X0 + 130 + STEP * 1.5} y={715} size={38} fill={PINK}>
          追加順のまま、B2 のあとに C3
        </Text>
      </g>
      <g opacity={enter(4)}>
        <rect
          x={X0 + 160}
          y={770}
          width={520}
          height={110}
          rx={16}
          fill="#fff"
          stroke={LINE}
          strokeWidth={3}
        />
        <Text x={X0 + 260} y={843} size={34}>
          出力
        </Text>
        <Text x={X0 + 460} y={846} size={50} fill={BLUE}>
          B2
        </Text>
      </g>
    </svg>
  );
}
