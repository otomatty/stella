// 文と動きの対応 (左にコード、右に書くことの札)
// 0 「description には、まず、ツールが何をするかを書きます。」2 行目を明るくし、「何をするか」の札。(用語「ツールの説明」は共通処理が重ねる。以降は beats の添字)
// 1 「次に、どんなときに使うかを書きます。」3 行目、「いつ使うか」の札。
// 2 「入力の order_id が何を表すかも、書きます。」4 行目、「入力の意味」の札。
// 3 「返さない情報を書くと、使わない場面が伝わります。」5 行目、「返さないもの」の札。
// 4 「目安は、1 つのツールに 3 文から 4 文以上です。」2〜5 行目を明るくし、札の右に「3〜4 文以上」。
// 5 「送料を尋ねられても、このツールは呼ばれにくくなります。」下に、問い合わせ → ツール (薄い) と、矢印の先の ✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, Chip, Mark, Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const code = [
  "description: [",
  '  "注文の配送状況と到着予定日を返します。",',
  '  "注文の状況を尋ねられたときに使います。",',
  '  "order_id は、調べる注文の番号です。",',
  '  "送料と返品の方法は返しません。",',
  '].join(""),',
];
const cards = [
  { label: "何をするか", note: "配送状況と到着予定日を返す" },
  { label: "いつ使うか", note: "注文の状況を尋ねられたとき" },
  { label: "入力の意味", note: "order_id は注文の番号" },
  { label: "返さないもの", note: "送料と返品の方法" },
];

export default function Write({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 2.6, 3.0, 3.4, 3.2, 3.6]);
  const time = useTime();
  const shown = [
    progress(at(0), 0, 0.4),
    progress(at(1), 0, 0.4),
    progress(at(2), 0, 0.4),
    progress(at(3), 0, 0.4),
  ];
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={290}
        width={976}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [1, 2, 3, 4] },
          { at: beats[5].start, lines: [4] },
        ]}
      />
      {cards.map((card, i) => (
        <Appear key={card.label} x={1470} y={250 + i * 125} amount={shown[i]}>
          <rect
            x={-380}
            y={-50}
            width={760}
            height={100}
            rx={18}
            fill="white"
            stroke={colors.assistant}
            strokeWidth={5}
          />
          <text x={-350} y={-4} fontSize={32} fontWeight={700} fill={colors.assistant}>
            {card.label}
          </text>
          <text x={-350} y={34} fontSize={26} fill={colors.ink}>
            {card.note}
          </text>
        </Appear>
      ))}
      <Chip
        x={1470}
        y={750}
        text="3〜4 文以上"
        color={colors.accent}
        solid
        font={28}
        amount={progress(at(4), 0, 0.4)}
      />
      <Chip
        x={1180}
        y={860}
        text="送料はいくらですか"
        color={colors.user}
        solid
        font={26}
        amount={progress(at(5), 0, 0.4)}
      />
      <Arrow
        from={{ x: 1350, y: 860 }}
        to={{ x: 1470, y: 860 }}
        color={colors.muted}
        draw={progress(at(5), 0.3, 0.4)}
      />
      <Chip
        x={1720}
        y={860}
        text="get_order_status"
        color={colors.assistant}
        mono
        font={26}
        opacity={0.35}
        amount={progress(at(5), 0.3, 0.4)}
      />
      <Mark x={1500} y={860} kind="ng" amount={progress(at(5), 0.8, 0.3)} />
    </Stage>
  );
}
