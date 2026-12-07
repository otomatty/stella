// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト。左から右へ時間が進む横線)
// 0 「注文 R42 が、529 で失敗しました。」横線の左に、R42 の札と赤い✕の点が 1 つ出る。
// 1 「いまは、失敗するたびに、すぐ送り直しています。」赤い✕の点が、すき間なく 5 つ並ぶ。
// 2 「それでも、また 529 が返ってきます。」点が増え続け、右へ矢印が伸びる。
// 3 「間隔を空けて、何度か試してから、あきらめるようにしたいと思います。」薄い青の点が、間隔を広げながら並び、最後にピンクの縦線 (止める位置) が出る。
// 4 「どう書けばよいでしょうか。」縦線のそばにピンクの「?」が出る。
//
// 主な矩形 [x, y, 幅, 高さ]: 横線 y=520 (x=260..1700)。赤い点は x=320..、青い点は y=720 の線上。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, Label, Mark, Pill, Question } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const redX = (i: number) => 330 + i * 70;
const blueX = [330, 400, 520, 760, 1240];

export default function Hammer({ beats }: MotionProps) {
  const at = useBeats(beats, [2.2, 2.6, 2.2, 4.0, 1.6]);
  const redCount =
    1 + Math.floor(progress(at(1), 0, 1.4) * 5) + Math.floor(progress(at(2), 0, 1.2) * 5);
  return (
    <Stage>
      <Appear x={330} y={360} amount={progress(at(0), 0, 0.45)}>
        <Pill x={0} y={0} text="注文 R42" font={34} mono />
      </Appear>
      <Label
        x={190}
        y={540}
        text="すぐ"
        size={30}
        color={colors.muted}
        opacity={progress(at(1), 0, 0.4)}
      />
      {Array.from({ length: 11 }, (_, i) => {
        const shown = i < redCount ? 1 : 0;
        return (
          <Mark
            key={redX(i)}
            x={redX(i)}
            y={520}
            kind="ng"
            amount={shown * progress(at(0), 0.2, 0.4)}
            size={22}
          />
        );
      })}
      <Arrow
        from={{ x: 1130, y: 520 }}
        to={{ x: 1700, y: 520 }}
        color={colors.muted}
        draw={progress(at(2), 0.3, 0.8)}
      />
      <Label
        x={190}
        y={740}
        text="間隔を空ける"
        size={30}
        color={colors.muted}
        opacity={progress(at(3), 0, 0.4)}
      />
      <line
        x1={300}
        y1={720}
        x2={1500}
        y2={720}
        stroke={colors.gray}
        strokeWidth={5}
        opacity={progress(at(3), 0, 0.4)}
      />
      {blueX.map((x, i) => (
        <Appear key={x} x={x} y={720} amount={progress(at(3), 0.3 + i * 0.5, 0.4)}>
          <circle r={18} fill={colors.blue} />
        </Appear>
      ))}
      <Appear x={1500} y={720} amount={progress(at(3), 2.8, 0.5)}>
        <path d="M 0 -70 V 70" stroke={colors.accent} strokeWidth={6} strokeDasharray="12 10" />
        <Label x={0} y={118} text="ここで終える" size={30} color={colors.accent} />
      </Appear>
      <Question x={1500} y={620} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
