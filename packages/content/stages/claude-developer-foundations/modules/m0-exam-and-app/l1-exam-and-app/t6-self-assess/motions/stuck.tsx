// 文と動きの対応 (知っているのに手が止まる)
// 0 「注文サポートから、Claude を呼び出す例は説明できます。」左の札「Claude を呼び出す」に緑の○。
// 1 「ただ、応答が届かなかったとき、どこから調べるかは迷います。」右の札「応答が届かない」に迷いの印 (点線)。
// 2 「学習の前に、自分の現状を確かめたいと思います。」下に「いまの現状」の札。
// 3 「どうすれば確かめられるでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, colors, QuestionMark, Txt, Verdict } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Stuck({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 4.6, 3.6, 2.4]);
  return (
    <Stage>
      <Card x={520} y={380} w={640} h={260} amount={progress(at(0), 0, 0.5)} color={colors.blue}>
        <Txt y={-30} size={46}>
          Claude を呼び出す
        </Txt>
        <Txt y={50} size={34} color={colors.mute}>
          注文サポートの例
        </Txt>
      </Card>
      <Verdict x={900} y={290} ok amount={progress(at(0), 1.4, 0.4)} />
      <Card
        x={1400}
        y={380}
        w={640}
        h={260}
        amount={progress(at(1), 0, 0.5)}
        color={colors.accent}
        dash
      >
        <Txt y={-30} size={46}>
          応答が届かない
        </Txt>
        <Txt y={50} size={34} color={colors.mute}>
          どこから調べる？
        </Txt>
      </Card>
      <Chip
        x={960}
        y={700}
        text="いまの現状"
        font={52}
        color={colors.violet}
        solid
        amount={progress(at(2), 0, 0.4)}
      />
      <QuestionMark x={1400} y={740} amount={progress(at(3), 0, 0.4)} size={150} />
    </Stage>
  );
}
