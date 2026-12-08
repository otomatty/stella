// 文と動きの対応 (どの資料で確かめるか迷う)
// 0 「解説記事ごとに、範囲や配点の書き方が違います。」3 枚の解説記事。棒の長さがそれぞれ違う。
// 1 「API の説明が古く、Agent SDK の仕様が見つからないこともあります。」1 枚に「古い」、3 枚目に「見つからない」の札。
// 2 「正しい範囲と仕様を、確かめたいと思います。」下に「正しい範囲と仕様」の札。
// 3 「どの資料を開けばよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, colors, QuestionMark, Txt } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const BARS = [
  [300, 220, 140],
  [180, 320, 260],
  [250, 150, 330],
];

export default function Lost({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 5.0, 3.4, 2.6]);
  return (
    <Stage>
      {BARS.map((bars, i) => (
        <Card
          key={bars.join("-")}
          x={420 + i * 540}
          y={440}
          w={440}
          h={440}
          amount={progress(at(0), i * 0.35, 0.5)}
          color={colors.blue}
        >
          <Txt y={-160} size={42}>
            解説記事
          </Txt>
          {bars.map((len, row) => (
            <g key={["範囲", "配点", "仕様"][row]}>
              <Txt x={-170} y={-70 + row * 90 + 12} size={30} color={colors.mute} anchor="start">
                {["範囲", "配点", "仕様"][row]}
              </Txt>
              <rect
                x={-60}
                y={-70 + row * 90 - 14}
                width={len * 0.75}
                height={28}
                rx={8}
                fill={colors.blue}
                opacity={0.5}
              />
            </g>
          ))}
        </Card>
      ))}
      <Chip
        x={420}
        y={730}
        text="説明が古い"
        font={36}
        color={colors.accent}
        solid
        amount={progress(at(1), 0, 0.4)}
      />
      <Chip
        x={1500}
        y={730}
        text="仕様が見つからない"
        font={36}
        color={colors.accent}
        solid
        amount={progress(at(1), 1.8, 0.4)}
      />
      <Chip
        x={820}
        y={880}
        text="正しい範囲と仕様"
        font={44}
        color={colors.violet}
        solid
        amount={progress(at(2), 0, 0.4)}
      />
      <QuestionMark x={1230} y={925} amount={progress(at(3), 0, 0.4)} size={130} />
    </Stage>
  );
}
