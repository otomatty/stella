// 文と動きの対応 (採点される問題)
// 0 「70 問のうち、採点されるのは 60 問です。」70 個の丸と「採点 60 問」の札。
// 1 「残りの 10 問は、採点されません。」10 個の丸が灰色になり「採点なし 10 問」の札。
// 2 「ただし、どの問題かは分かりません。」灰色の丸が元の色に戻り、「?」が出る。
// 3 「だから、全問に答えます。」すべての丸に印が付く。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, QuestionMark } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const UNSCORED = new Set([3, 11, 19, 26, 34, 41, 47, 55, 62, 68]);

export default function Scored({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 2.6, 3.0, 2.2]);
  const gray = progress(at(1), 0.2, 0.4) * (1 - progress(at(2), 0.2, 0.4));
  const done = progress(at(3), 0, 0.6);
  return (
    <Stage>
      <Chip
        x={620}
        y={200}
        text="採点 60 問"
        font={52}
        color={colors.violet}
        solid
        amount={progress(at(0), 0.3, 0.4)}
      />
      <Chip
        x={1300}
        y={200}
        text="採点なし 10 問"
        font={52}
        color={colors.mute}
        solid
        amount={progress(at(1), 0.5, 0.4)}
      />
      {Array.from({ length: 70 }, (_, i) => {
        const x = 360 + (i % 14) * 90;
        const y = 400 + Math.floor(i / 14) * 100;
        const off = UNSCORED.has(i);
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: 固定の 70 個の丸で、並びは変わらない。
          <Appear key={i} x={x} y={y} amount={progress(at(0), i * 0.012, 0.3)}>
            <circle
              r={30}
              fill={off && gray > 0 ? colors.mute : colors.violet}
              opacity={off && gray > 0 ? 0.3 + 0.7 * (1 - gray) : 1}
            />
            <path
              d="M -13 0 L -4 10 L 14 -10"
              fill="none"
              stroke="white"
              strokeWidth={6}
              strokeLinecap="round"
              opacity={done}
            />
          </Appear>
        );
      })}
      <QuestionMark x={960} y={150} amount={progress(at(2), 0.3, 0.4)} size={120} />
    </Stage>
  );
}
