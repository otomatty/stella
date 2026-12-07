// 文と動きの対応 (左にコード、右に呼び出しの連なり)
// 0 「コードでは、操作ごとに 4 つのツールを渡しています。」2〜5 行目を明るくし、右に灰色の札 4 枚。
// 1 「Claude は、まず list_orders で、注文の一覧を調べます。」2 行目、1 枚目が紫になる。
// 2 「一覧には似た注文が並び、取り違える可能性があります。」1 枚目の右に 2 件の一覧の札と、ピンクの「?」。
// 3 「続けて、get_order、check_return、create_return を順に呼びます。」3〜5 行目、2〜4 枚目が順に紫になり矢印でつながる。
// 4 「1 つの返品に、4 回の呼び出しが要ります。」札の右に「4 回」。
// 5 「そこで、仕事の単位で、2 つにまとめます。」2・3 行目が find_order・start_return に変わり、4・5 行目が空になる。右の札も 2 枚になる。
// 6 「呼び出しの回数も、選び間違える機会も減ります。」「2 回」に変わる。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, Chip, Slip, Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const code = [
  "tools: [",
  "  list_orders,",
  "  get_order,",
  "  check_return,",
  "  create_return,",
  "],",
];
const names = ["list_orders", "get_order", "check_return", "create_return"];
const Y = [300, 430, 560, 690];
const X = 1180;

export default function Trace({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.6, 3.6, 5.0, 3.0, 3.6, 3.6]);
  const time = useTime();
  const merged = progress(at(5), 0.3, 0.5);
  const on = [
    progress(at(1), 0.2, 0.3),
    progress(at(3), 0.5, 0.3),
    progress(at(3), 1.7, 0.3),
    progress(at(3), 2.9, 0.3),
  ];
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={300}
        width={800}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1, 2, 3, 4] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [2, 3, 4] },
          { at: beats[4].start, lines: [1, 2, 3, 4] },
          { at: beats[5].start, lines: [1, 2] },
          { at: beats[6].start, lines: [1, 2] },
        ]}
        swaps={[
          { line: 1, to: "  find_order,", at: beats[5].start },
          { line: 2, to: "  start_return,", at: beats[5].start },
          { line: 3, to: " ", at: beats[5].start },
          { line: 4, to: " ", at: beats[5].start },
        ]}
      />
      {names.map((name, i) => (
        <g key={name}>
          <Chip
            x={X}
            y={Y[i]}
            text={name}
            color={on[i] > 0 ? colors.assistant : colors.muted}
            solid={on[i] > 0.5}
            mono
            font={28}
            amount={progress(at(0), 0.2 + i * 0.15, 0.4)}
            opacity={1 - merged}
          />
          {i > 0 ? (
            <Arrow
              from={{ x: X, y: Y[i - 1] + 30 }}
              to={{ x: X, y: Y[i] - 30 }}
              color={colors.assistant}
              draw={on[i] * (1 - merged)}
              width={4}
            />
          ) : null}
        </g>
      ))}
      <Chip
        x={X}
        y={Y[0]}
        text="find_order"
        color={colors.assistant}
        solid
        mono
        font={28}
        amount={merged}
      />
      <Chip
        x={X}
        y={Y[1]}
        text="start_return"
        color={colors.assistant}
        solid
        mono
        font={28}
        amount={merged}
      />
      <Arrow
        from={{ x: X, y: Y[0] + 30 }}
        to={{ x: X, y: Y[1] - 30 }}
        color={colors.assistant}
        draw={merged}
        width={4}
      />
      <Slip
        x={1590}
        y={Y[0]}
        width={320}
        font={26}
        rows={[{ text: "A-1042" }, { text: "A-1024" }]}
        amount={progress(at(2), 0.2, 0.4) * (1 - merged)}
        state="focus"
      />
      <Appear x={1780} y={Y[0] - 80} amount={progress(at(2), 0.6, 0.4) * (1 - merged)}>
        <text textAnchor="middle" fontSize={90} fontWeight={700} fill={colors.accent}>
          ?
        </text>
      </Appear>
      <Chip
        x={1590}
        y={Y[2] + 60}
        text="4 回"
        color={colors.accent}
        solid
        font={40}
        amount={progress(at(4), 0.2, 0.4) * (1 - progress(at(6), 0, 0.4))}
      />
      <Chip
        x={1590}
        y={Y[2] + 60}
        text="2 回"
        color={colors.ok}
        solid
        font={40}
        amount={progress(at(6), 0.2, 0.4)}
      />
    </Stage>
  );
}
