// 文と動きの対応 (選ぶ数)
// 0 「問い合わせ窓口が、注文番号と、届いた日を尋ねています。」左に場面の札。
// 1 「問いには、伝えるものを 2 つ選ぶと書かれています。」右上に問いと「2 つ選ぶ」の札。A〜D が出る。
// 2 「選ぶ数は、問題ごとに書かれているので、先に確かめます。」「2 つ選ぶ」をピンクの枠で囲む。
// 3 「場面の条件に合う、注文番号と届いた日を選びます。」A と B に緑の○、C と D は薄くなる。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, colors, Lines, OptionList, Ring, Txt } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const items = [
  { id: "A", lines: ["注文番号を伝える"] },
  { id: "B", lines: ["届いた日を伝える"] },
  { id: "C", lines: ["今日の天気を伝える"] },
  { id: "D", lines: ["好きな本を伝える"] },
];

export default function Count({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.8, 4.4, 3.8]);
  const pick = progress(at(3), 0, 0.4);
  return (
    <Stage>
      <Card x={520} y={520} w={860} h={520} amount={progress(at(0), 0, 0.5)} color={colors.blue}>
        <Txt y={-190} size={34} color={colors.blue}>
          場面
        </Txt>
        <Lines
          lines={["問い合わせ窓口が、", "注文番号と、届いた日を", "尋ねています。"]}
          y={20}
          size={46}
          gap={1.6}
        />
      </Card>
      <Appear x={1400} y={190} amount={progress(at(1), 0, 0.4)}>
        <Txt x={-300} size={44} anchor="start">
          問い　伝えるものは？
        </Txt>
      </Appear>
      <Chip
        x={1620}
        y={290}
        text="2 つ選ぶ"
        font={38}
        color={colors.accent}
        solid
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Ring x={1620} y={290} w={230} h={72} amount={progress(at(2), 0, 0.3)} />
      <OptionList
        x={1400}
        y={650}
        w={880}
        rowH={150}
        size={38}
        items={items}
        amounts={[0, 1, 2, 3].map((i) => progress(at(1), 0.5 + i * 0.4, 0.4))}
        right={[pick, pick, 0, 0]}
        dim={[0, 0, pick, pick]}
      />
    </Stage>
  );
}
