// 文と動きの対応 (判定の読み方。当てる)
// 0 「判定は、問題なしか問題ありで届きます。」上の 2 行が出る。
// 1 「問題なしなら、本処理に渡します。」1 行目の右に「本処理へ」と ○。
// 2 「問題ありなら、本処理に渡しません。」2 行目の右に「渡さない」と ✕。
// 3 「小さいモデルの呼び出しそのものが、拒否されることもあります。」3 行目 (stop_reason: "refusal") が出る。
// 4 「この入力は、本処理に渡してよいでしょうか。」3 行目の右にピンクの「?」。
// 5 「渡しません。」「?」が消えて「渡さない」と ✕。
// 6 「stop_reason が refusal の応答は、問題ありとして扱います。」「問題ありとして扱う」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Arrow, Check, Chip, colors, Cross, MONO, QuestionMark } from "./lib/ui";

const rows = [
  { y: 320, text: "問題なし", color: colors.green, mono: false },
  { y: 540, text: "問題あり", color: colors.red, mono: false },
  { y: 760, text: 'stop_reason: "refusal"', color: colors.claude, mono: true },
];

export default function Read({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 2.4, 2.8, 3.4, 2.6, 1.6, 4.4]);
  const shown = [progress(at(0), 0.2, 0.4), progress(at(0), 0.8, 0.4), progress(at(3), 0.2, 0.4)];
  const reveal = progress(at(5), 0.2, 0.3);
  return (
    <Stage>
      {rows.map((row, i) => (
        <Appear key={row.text} x={560} y={row.y} amount={shown[i]}>
          <rect
            x={-420}
            y={-70}
            width={840}
            height={140}
            rx={18}
            fill="white"
            stroke={row.color}
            strokeWidth={5}
          />
          <text
            y={12}
            textAnchor="middle"
            fontFamily={row.mono ? MONO : undefined}
            fontSize={row.mono ? 40 : 44}
            fontWeight={600}
            fill={colors.ink}
          >
            {row.text}
          </text>
        </Appear>
      ))}
      <Arrow from={{ x: 1000, y: 320 }} to={{ x: 1140, y: 320 }} draw={progress(at(1), 0.2, 0.4)} />
      <Chip
        x={1330}
        y={320}
        text="本処理へ"
        color={colors.claude}
        solid
        amount={progress(at(1), 0.4, 0.4)}
      />
      <Check x={1500} y={320} amount={progress(at(1), 0.9, 0.3)} size={20} />
      <Arrow from={{ x: 1000, y: 540 }} to={{ x: 1140, y: 540 }} draw={progress(at(2), 0.2, 0.4)} />
      <Chip
        x={1330}
        y={540}
        text="渡さない"
        color={colors.ink}
        amount={progress(at(2), 0.4, 0.4)}
      />
      <Cross x={1480} y={540} amount={progress(at(2), 0.9, 0.3)} size={16} />
      <QuestionMark x={1330} y={830} amount={progress(at(4), 0.2, 0.4) * (1 - reveal)} />
      <Arrow from={{ x: 1000, y: 760 }} to={{ x: 1140, y: 760 }} draw={progress(at(5), 0.2, 0.4)} />
      <Chip x={1330} y={760} text="渡さない" color={colors.ink} amount={reveal} />
      <Cross x={1480} y={760} amount={progress(at(5), 0.6, 0.3)} size={16} />
      <Chip
        x={1500}
        y={880}
        text="問題ありとして扱う"
        color={colors.red}
        font={26}
        amount={progress(at(6), 0.4, 0.4)}
      />
    </Stage>
  );
}
