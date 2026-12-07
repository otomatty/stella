// 文と動きの対応 (左にコード、右に 2 つのグループ)
// 0 「ツールが増えるときは、名前の頭にサービス名を付けます。」2〜5 行目を明るくする。
// 1 「orders の付くものは、注文のツールです。」2・3 行目の orders_ に青の下線。右に青のグループの枠。
// 2 「shipping の付くものは、配送のツールです。」4・5 行目の shipping_ に紫の下線。右に紫のグループの枠。
// (用語「ツールの名前空間」の文は共通処理が重ねる。以降は beats の添字)
// 3 「似たツールが増えても、選び分けやすくなります。」2〜5 行目を明るくし、2 つの枠が残る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const code = [
  "tools: [",
  "  orders_find_order,",
  "  orders_start_return,",
  "  shipping_track_parcel,",
  "  shipping_get_rate,",
  "],",
];
const group = (
  x: number,
  y: number,
  title: string,
  items: string[],
  color: string,
  amount: number,
) => (
  <Appear x={x} y={y} amount={amount}>
    <rect
      x={-330}
      y={-130}
      width={660}
      height={260}
      rx={22}
      fill="white"
      stroke={color}
      strokeWidth={6}
    />
    <text y={-70} textAnchor="middle" fontSize={34} fontWeight={700} fill={color}>
      {title}
    </text>
    {items.map((item, i) => (
      <Chip key={item} x={0} y={-5 + i * 70} text={item} color={color} mono font={26} />
    ))}
  </Appear>
);

export default function Names({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.2, 3.2, 3.4]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={290}
        width={900}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1, 2, 3, 4] },
          { at: beats[1].start, lines: [1, 2] },
          { at: beats[2].start, lines: [3, 4] },
          { at: beats[3].start, lines: [1, 2, 3, 4] },
        ]}
        underlines={[
          { line: 1, text: "orders_", color: colors.user, from: beats[1].start },
          { line: 2, text: "orders_", color: colors.user, from: beats[1].start },
          { line: 3, text: "shipping_", color: colors.assistant, from: beats[2].start },
          { line: 4, text: "shipping_", color: colors.assistant, from: beats[2].start },
        ]}
      />
      {group(
        1500,
        330,
        "orders_ 注文",
        ["orders_find_order", "orders_start_return"],
        colors.user,
        progress(at(1), 0.2, 0.5),
      )}
      {group(
        1500,
        650,
        "shipping_ 配送",
        ["shipping_track_parcel", "shipping_get_rate"],
        colors.assistant,
        progress(at(2), 0.2, 0.5),
      )}
    </Stage>
  );
}
