// 文と動きの対応 (2 つの窓: 返品の相談 (青)、配送先の訂正 (紫))
// 0 「同じ利用者 U17 が、2 つのタブで注文サポートを使っています。」2 つの窓と、それぞれの最初の発言の札。
// 1 「どちらも、同じ利用者の画面です。」2 つの窓の上に「U17」の札。
// 2 「返品のタブには、返品のやり取りだけを送りたいと思います。」返品の窓にピンクの枠、配送先の窓を薄くする。
// 3 「履歴を、どう選べばよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Browser, Card, Chip, colors, QuestionMark } from "./lib/parts";

export default function TwoTabs({ beats }: MotionProps) {
  const at = useBeats(beats);
  const dim = 1 - 0.65 * progress(at(2), 0, 0.4);
  const frame = progress(at(2), 0, 0.4);
  return (
    <Stage>
      <Chip
        x={960}
        y={170}
        text="利用者 U17"
        color={colors.ink}
        solid
        amount={progress(at(1), 0, 0.4)}
      />
      <Browser x={480} y={540} w={800} h={560} title="返品の相談" amount={progress(at(0), 0, 0.5)}>
        <Card
          x={0}
          y={-20}
          w={460}
          font={32}
          color={colors.user}
          lines={["返品の方法は？"]}
          amount={progress(at(0), 0.4, 0.4)}
        />
      </Browser>
      <Appear x={0} y={0} amount={1} opacity={dim}>
        <Browser
          x={1440}
          y={540}
          w={800}
          h={560}
          title="配送先の訂正"
          amount={progress(at(0), 0.2, 0.5)}
        >
          <Card
            x={0}
            y={-20}
            w={460}
            font={32}
            color={colors.system}
            lines={["届け先を変えたい"]}
            amount={progress(at(0), 0.6, 0.4)}
          />
        </Browser>
      </Appear>
      <Appear x={480} y={540} amount={1} opacity={frame}>
        <rect
          x={-420}
          y={-300}
          width={840}
          height={600}
          rx={28}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
        />
      </Appear>
      <QuestionMark x={960} y={560} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
