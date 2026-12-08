// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// motion の beats は、用語の幕 (term) の文を数えない。
// 0 「注文サポートで、夜に、案内文の作成を続けて送っています。」左に注文サポートの枠、矢印、右に API の枠が出る。
// 1 「最初のうちは、どの応答も成功しています。」下に HTTP 200 の札が 4 つ並ぶ。
// (用語の幕 「途中から、レート制限に届き、429 が返るようになりました。」)
// 2 「429 になる前に、残りが少ないと気づきたいと思います。」赤い HTTP 429 の札が 2 つ並び、上にピンクの破線の目盛りが出る。
// 3 「どこを見ればよいでしょうか。」破線の目盛りの横にピンクの「?」が出る。
//
// 主な矩形 [x, y, 幅, 高さ]: 注文サポート [160,250,420,200]、API [1340,250,420,200]、札は y=760 (x=330..1590、間隔 252)。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Box, colors, Label, Pill, Question } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const SLIPS = [
  { text: "HTTP 200", color: colors.blue },
  { text: "HTTP 200", color: colors.blue },
  { text: "HTTP 200", color: colors.blue },
  { text: "HTTP 200", color: colors.blue },
  { text: "HTTP 429", color: colors.red },
  { text: "HTTP 429", color: colors.red },
];
const X = (i: number) => 330 + i * 252;

export default function Night({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 2.4, 3.4, 1.6]);
  return (
    <Stage>
      <Box x={370} y={350} width={420} height={200} amount={progress(at(0), 0, 0.5)}>
        <Label y={-20} text="注文サポート" size={36} />
        <Label y={36} text="夜の一括処理" size={30} color={colors.muted} />
      </Box>
      <Arrow from={{ x: 600, y: 350 }} to={{ x: 1100, y: 350 }} draw={progress(at(0), 0.8, 0.8)} />
      <Box x={1550} y={350} width={420} height={200} amount={progress(at(0), 1.6, 0.5)}>
        <Label y={12} text="API" size={44} />
      </Box>
      {SLIPS.map((slip, i) => (
        <Pill
          key={`${slip.text}-${X(i)}`}
          x={X(i)}
          y={760}
          text={slip.text}
          font={32}
          fill={slip.color}
          color="white"
          mono
          amount={i < 4 ? progress(at(1), i * 0.4, 0.4) : progress(at(2), (i - 4) * 0.4, 0.4)}
        />
      ))}
      <Label
        x={X(0) - 150}
        y={700}
        text="応答"
        size={30}
        anchor="start"
        color={colors.muted}
        opacity={progress(at(1), 0, 0.4)}
      />
      <Appear x={960} y={600} amount={progress(at(2), 0.9, 0.5)}>
        <rect
          x={-600}
          y={-26}
          width={1200}
          height={52}
          rx={14}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          strokeDasharray="14 10"
        />
        <Label y={11} text="制限の残り" size={30} color={colors.accent} />
      </Appear>
      <Question x={1640} y={600} amount={progress(at(3), 0, 0.4)} r={36} />
    </Stage>
  );
}
