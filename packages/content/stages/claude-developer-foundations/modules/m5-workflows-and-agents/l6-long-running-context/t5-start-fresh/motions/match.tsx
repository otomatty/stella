// 文と動きの対応 (左の状況を、右の手段へ結ぶ)
// 0 「状況と手段を、組み合わせてみます。」左に 4 つの状況、右に 3 つの手段。
// 1 「2 回直しても直らないときは、新しく始めます。」状況 1 から「新しく始める」へ矢印。
// 2 「関係のない作業に移るときも、新しく始めます。」状況 2 から「新しく始める」へ矢印。
// 3 「履歴が役立つ続きは、resume で再開します。」状況 3 から「resume で再開する」へ矢印。
// 4 「圧縮して続けるときは、落ちた条件を言い直します。」状況 4 から「落ちた条件を言い直す」へ矢印。
// 5 「手段は、次の仕事に必要な情報で選びます。」3 つの手段を囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Blk, colors, progress, Stage, useBeats } from "./lib/kit";

const SITS = ["2 回直しても直らない", "関係のない作業に移る", "履歴が役立つ続き", "圧縮して続ける"];
const MEANS = [
  { text: "新しく始める", y: 250, fill: colors.blue, ink: "white", mono: false },
  { text: "resume で再開する", y: 500, fill: colors.violet, ink: "white", mono: true },
  { text: "落ちた条件を言い直す", y: 730, fill: colors.gray, ink: colors.ink, mono: false },
];
const TO = [0, 0, 1, 2];

export default function Match({ beats }: MotionProps) {
  const at = useBeats(beats);
  const cols = progress(at(0), 0, 0.5);
  const pick = progress(at(5), 0, 0.4);
  return (
    <Stage>
      {SITS.map((s, i) => (
        <Blk key={s} x={120} y={190 + i * 150} w={720} h={110} lines={[s]} amount={cols} />
      ))}
      {MEANS.map((m) => (
        <Blk
          key={m.text}
          x={1200}
          y={m.y}
          w={560}
          h={110}
          lines={[m.text]}
          fill={m.fill}
          ink={m.ink}
          mono={m.mono}
          font={m.mono ? 26 : 28}
          amount={cols}
          focus={pick}
        />
      ))}
      {SITS.map((s, i) => (
        <Arrow
          key={`a${s}`}
          from={{ x: 850, y: 245 + i * 150 }}
          to={{ x: 1190, y: MEANS[TO[i]].y + 55 }}
          amount={progress(at(i + 1), 0, 0.5)}
          color={MEANS[TO[i]].fill === colors.gray ? colors.mute : MEANS[TO[i]].fill}
        />
      ))}
    </Stage>
  );
}
