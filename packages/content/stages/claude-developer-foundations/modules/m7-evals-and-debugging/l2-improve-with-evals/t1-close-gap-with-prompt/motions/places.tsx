// 文と動きの対応 (左にコード 3 行、右に「落ち方 → 直す場所」の 3 段。コードは書き換えない)
// 0 「落ち方に合う場所は、S04 のほかにもあります。」コードの 3 行が出る。
// 1 「S04 の直す場所は、system の指示でした。」1 行目を明るくし、system に青の下線。1 段目 (S04 → 指示) が出る。
// 2 「S09 は、分類結果の前にあいさつが付きました。」2 段目の落ち方の札 (S09) が出る。
// 3 「返す形を、構造化出力で指定します。」2 行目を明るくし、output_config.format に紫の下線。2 段目の直す場所の札が出る。
// 4 「S16 は、問い合わせ文の中の指示に従いました。」3 段目の落ち方の札 (S16) が出る。
// 5 「問い合わせ文は、タグで囲んでデータとして渡します。」3 行目を明るくし、<ticket> に青緑の下線。3 段目の直す場所の札が出る。
// 6 「落ちたケースごとに、原因に合う場所を選びます。」コードを全行明るくし、3 段をそろえて見せる。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, Cross } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

const LINES = [
  'system = "返品の案内には、期限を含める。"',
  'output_config={"format": schema},',
  'user = f"<ticket>{inquiry}</ticket>"',
];
const ROWS = [260, 510, 760];
const LEFT = { x: 990, w: 380 };
const RIGHT = { x: 1500, w: 380 };

function Row({
  y,
  failed,
  place,
  color,
  fill,
  appear,
  placeAppear,
}: {
  y: number;
  failed: string;
  place: string;
  color: string;
  fill: string;
  appear: number;
  placeAppear: number;
}) {
  return (
    <g>
      <Card x={LEFT.x} y={y} w={LEFT.w} h={120} lines={[failed]} font={28} amount={appear} />
      <Cross x={LEFT.x + LEFT.w - 30} y={y + 60} amount={appear} />
      <g opacity={placeAppear}>
        <path
          d={`M ${LEFT.x + LEFT.w + 16} ${y + 60} H ${RIGHT.x - 20}`}
          stroke={colors.ink}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <path
          d={`M ${RIGHT.x - 38} ${y + 46} L ${RIGHT.x - 20} ${y + 60} L ${RIGHT.x - 38} ${y + 74}`}
          fill="none"
          stroke={colors.ink}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <Card
        x={RIGHT.x}
        y={y}
        w={RIGHT.w}
        h={120}
        lines={[place]}
        font={30}
        tag="直す場所"
        tagColor={color}
        fill={fill}
        amount={placeAppear}
      />
    </g>
  );
}

export default function Places({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  return (
    <Stage>
      <Appear amount={progress(at(0), 0, 0.5)}>
        <CodePane
          lines={LINES}
          x={40}
          y={340}
          width={940}
          fontSize={34}
          time={time}
          lit={[
            { at: beats[0].start, lines: [0, 1, 2] },
            { at: beats[1].start, lines: [0] },
            { at: beats[3].start, lines: [1] },
            { at: beats[5].start, lines: [2] },
            { at: beats[6].start, lines: [0, 1, 2] },
          ]}
          underlines={[
            {
              line: 0,
              text: "system",
              color: colors.prompt,
              from: beats[1].start,
              to: beats[2].start,
            },
            {
              line: 1,
              text: "output_config",
              color: colors.answer,
              from: beats[3].start,
              to: beats[4].start,
            },
            {
              line: 2,
              text: "<ticket>",
              color: colors.tag,
              from: beats[5].start,
              to: beats[6].start,
            },
          ]}
        />
      </Appear>
      <Row
        y={ROWS[0]}
        failed="S04 期限なし"
        place="指示"
        color={colors.prompt}
        fill="#DCE7FD"
        appear={progress(at(1), 0, 0.4)}
        placeAppear={progress(at(1), 0.3, 0.4)}
      />
      <Row
        y={ROWS[1]}
        failed="S09 前置きあり"
        place="返す形の指定"
        color={colors.answer}
        fill="#EBDDF7"
        appear={progress(at(2), 0, 0.4)}
        placeAppear={progress(at(3), 0, 0.4)}
      />
      <Row
        y={ROWS[2]}
        failed="S16 文中の指示"
        place="入力のタグ"
        color={colors.tag}
        fill="#D5EEEE"
        appear={progress(at(4), 0, 0.4)}
        placeAppear={progress(at(5), 0, 0.4)}
      />
    </Stage>
  );
}
