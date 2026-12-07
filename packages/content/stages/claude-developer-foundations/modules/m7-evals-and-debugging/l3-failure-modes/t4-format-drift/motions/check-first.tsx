// 文と動きの対応 (stop_reason ごとの扱い)
// 0 「ただし、拒否や上限で止まった応答は、形が合わないことがあります。」refusal と max_tokens の札。
// 1 「そのため、中身を読む前に、stop_reason を確かめます。」stop_reason の札が左に出て囲まれる。
// 2 「max_tokens なら、上限を上げて、送り直します。」max_tokens の行に「送り直す」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Box, colors, Pill, progress, Stage, useBeats } from "./lib/kit";

export default function CheckFirst({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Box
        x={90}
        y={330}
        w={560}
        h={150}
        lines={["stop_reason"]}
        font={42}
        mono
        stroke={colors.violet}
        color={colors.violet}
        amount={progress(at(1), 0, 0.4)}
        focus={progress(at(1), 0.2, 0.3)}
      />
      <Arrow
        x1={670}
        y1={405}
        x2={780}
        y2={255}
        color={colors.ink}
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Arrow
        x1={670}
        y1={405}
        x2={780}
        y2={555}
        color={colors.ink}
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Pill
        x={1000}
        y={250}
        text="refusal"
        fill={colors.violet}
        font={40}
        mono
        amount={progress(at(0), 0, 0.4)}
      />
      <Pill
        x={1000}
        y={560}
        text="max_tokens"
        fill={colors.violet}
        font={40}
        mono
        amount={progress(at(0), 0.4, 0.4)}
      />
      <Box
        x={1260}
        y={195}
        w={560}
        h={110}
        lines={["形が合わないことがある"]}
        font={36}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Box
        x={1260}
        y={505}
        w={560}
        h={110}
        lines={["上限を上げて送り直す"]}
        font={36}
        stroke={colors.blue}
        color={colors.blue}
        amount={progress(at(2), 0, 0.4)}
        focus={progress(at(2), 0.3, 0.3)}
      />
    </Stage>
  );
}
