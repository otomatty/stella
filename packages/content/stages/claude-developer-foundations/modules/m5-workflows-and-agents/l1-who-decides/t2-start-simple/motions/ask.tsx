// 文と動きの対応 (左に利用者、右に資料と答えの札)
// 0 「注文サポートに、返品についての質問が届きました。」スマホに青い吹き出し。
// 1 「返品の規約は、手元の資料にあります。」右上に「返品の規約」の札。
// 2 「この質問に、規約に沿って答えたいと思います。」スマホにピンク点線の吹き出しと、右下に「規約に沿った答え」の点線の札。
// 3 「どんな作りにすればよいでしょうか。」2 枚の札の間にピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card } from "./lib/figure";
import { colors, Learner, QuestionMark } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Ask({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.0, 4.0, 2.6]);
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner
            ask={progress(at(0), 0.3, 0.4)}
            askLines={["返品したい", "のですが"]}
            notice={progress(at(2), 0.1, 0.5)}
            noticeLines={["規約に沿って", "答えます"]}
          />
        </g>
      </Appear>
      <Card
        x={1450}
        y={290}
        w={560}
        h={130}
        title="返品の規約"
        color={colors.app}
        amount={progress(at(1), 0, 0.4)}
        size={38}
      />
      <Card
        x={1450}
        y={700}
        w={560}
        h={130}
        title="規約に沿った答え"
        color={colors.claude}
        dashed
        amount={progress(at(2), 0.5, 0.4)}
        size={38}
      />
      <QuestionMark x={1450} y={560} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
