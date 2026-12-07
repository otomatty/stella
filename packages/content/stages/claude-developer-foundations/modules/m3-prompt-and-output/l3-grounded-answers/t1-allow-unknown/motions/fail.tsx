// 文と動きの対応 (左にコード、右に図。コードの枠は [60,360,900,276]、1 行 45px)
// 0 「まず、規約の内容で答えるよう頼みます。」コードの 1・2 行目を明るくする。
// 1 「利用者の質問を、そのまま送ります。」右の上に、青の吹き出しが出る。
// 2 「Claude は、送料はお客様の負担だと答えました。」吹き出しの下に、灰色の返事のカードが出る。
// 3 「規約のどこにも、そんな決まりはありません。」返事のカードに赤の枠と✕が付く。
// 4 「事実と違う内容を作ることを、ハルシネーションと呼びます。」用語の表示。図は変わらない。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Bubble, Card, colors } from "./lib/kit";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

export const failCode = ["system: `返品規約を渡します。", "規約の内容で答えてください。`,"];

export default function Fail({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.2, 2.0, 2.8, 2.4, 3.4]);
  return (
    <Stage>
      <text x={60} y={320} fontSize={26} fill={colors.ink}>
        Claude への指示
      </text>
      <CodePane
        lines={failCode}
        x={60}
        y={350}
        width={940}
        fontSize={36}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [0, 1] },
        ]}
      />
      <Appear x={1420} y={330} amount={progress(at(1), 0, 0.45)}>
        <Bubble width={560} lines={["返品の送料は、誰が払いますか"]} />
      </Appear>
      <Arrow
        x1={1420}
        y1={390}
        x2={1420}
        y2={500}
        amount={progress(at(2), 0, 0.4)}
        color={colors.muted}
      />
      <Appear x={1420} y={620} amount={progress(at(2), 0.3, 0.45)}>
        <Card
          width={560}
          lines={["送料は、お客様の", "ご負担です"]}
          stroke={colors.red}
          strokeAmount={progress(at(3), 0, 0.4)}
          mark={false}
          markAmount={progress(at(3), 0, 0.4)}
          font={32}
        />
      </Appear>
    </Stage>
  );
}
