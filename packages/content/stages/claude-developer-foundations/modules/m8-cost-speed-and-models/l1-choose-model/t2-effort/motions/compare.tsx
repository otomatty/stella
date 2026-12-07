// 文と動きの対応 (同じ評価のセットで確かめる流れ)
// 0 「設定を変えたら、同じ評価のセットで確かめます。」評価のセットの札 3 枚と、「effort: low」の札。矢印でつなぐ。
// 1 「質が保てていれば、その設定を使います。」右上に緑の「その設定を使う」の札と矢印。
// 2 「足りなければ、effort を元に戻します。」右下に「effort を元に戻す」の札と矢印。
// 3 「モデルを替えるときも、同じ評価のセットで比べます。」下に「Claude Haiku 5.5」の札。評価のセットから矢印。
//
// 主な矩形 [x, y, 幅, 高さ]: 評価のセット [90,350,420,300]、「effort: low」[670,365,460,110]、Haiku 5.5 [670,665,460,110]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, Card, colors, Pill, progress, Stage, useBeats } from "./lib/kit";

const ITEMS = ["返品したいです", "届いた商品が違います", "注文を取り消したいです"];

export default function Compare({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 2.6, 2.6, 3.4]);
  return (
    <Stage>
      <Appear x={300} y={290} amount={progress(at(0), 0, 0.4)}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          評価のセット
        </text>
      </Appear>
      {ITEMS.map((text, i) => (
        <Card
          key={text}
          x={300}
          y={400 + i * 130}
          w={420}
          h={100}
          lines={[text]}
          font={30}
          amount={progress(at(0), 0.2 + i * 0.2, 0.4)}
        />
      ))}
      <Arrow x1={530} y1={470} x2={660} y2={420} draw={progress(at(0), 1.4, 0.5)} />
      <Card
        x={900}
        y={420}
        w={460}
        h={110}
        lines={["effort: low"]}
        font={38}
        mono
        color={colors.speed}
        amount={progress(at(0), 1.6, 0.45)}
      />
      <Arrow x1={1140} y1={400} x2={1330} y2={330} draw={progress(at(1), 0, 0.5)} />
      <Pill
        x={1600}
        y={330}
        text="その設定を使う"
        font={34}
        fill={colors.good}
        color="white"
        amount={progress(at(1), 0.5, 0.45)}
      />
      <Arrow x1={1140} y1={440} x2={1330} y2={510} draw={progress(at(2), 0, 0.5)} />
      <Pill
        x={1600}
        y={510}
        text="effort を元に戻す"
        font={34}
        amount={progress(at(2), 0.5, 0.45)}
      />
      <Arrow x1={530} y1={600} x2={660} y2={700} draw={progress(at(3), 0, 0.5)} />
      <Card
        x={900}
        y={720}
        w={460}
        h={110}
        lines={["Claude Haiku 5.5"]}
        font={34}
        mono
        amount={progress(at(3), 0.5, 0.45)}
      />
    </Stage>
  );
}
