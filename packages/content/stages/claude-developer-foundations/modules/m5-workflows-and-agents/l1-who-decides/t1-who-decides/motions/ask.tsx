// 文と動きの対応 (左に利用者、右に 2 つの仕事の札)
// 0 「利用者が、注文サポートに、注文が届かないと問い合わせました。」スマホに青い吹き出し。
// 1 「答えるには、注文の状況を調べてから、返信を作る必要があります。」「注文の状況を調べる」「返信を作る」の札が上下に出る (順番の矢印は無い)。
// 2 「調べる機能は、ツールとして用意してあります。」上の札の下にツール名 get_order_status。
// 3 「この 2 つを、順に進める仕組みを作りたいと思います。」スマホにピンク点線の吹き出し。
// 4 「調べる順番は、誰が決めればよいでしょうか。」2 枚の札の間にピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card } from "./lib/figure";
import { Chip, colors, Learner, QuestionMark } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Ask({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 4.4, 3.0, 3.6, 2.4]);
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner
            ask={progress(at(0), 0.3, 0.4)}
            askLines={["注文が届かない", "のですが"]}
            notice={progress(at(3), 0.1, 0.5)}
            noticeLines={["調べてから", "答えます"]}
          />
        </g>
      </Appear>
      <Card
        x={1450}
        y={290}
        w={560}
        h={130}
        title="注文の状況を調べる"
        color={colors.app}
        amount={progress(at(1), 0, 0.4)}
        size={36}
      />
      <Card
        x={1450}
        y={700}
        w={560}
        h={130}
        title="返信を作る"
        color={colors.claude}
        amount={progress(at(1), 0.5, 0.4)}
        size={36}
      />
      <Chip
        x={1450}
        y={400}
        text="get_order_status"
        color={colors.app}
        mono
        font={30}
        amount={progress(at(2), 0, 0.4)}
      />
      <QuestionMark x={1450} y={600} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
