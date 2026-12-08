// 文と動きの対応 (場面 → やりたいこと → 問い)
// 0 「配送手順書 delivery.md には、受付時刻が書かれています。」手順書の札が出る。
// 1 「この受付時刻を、16 時に直したいと思います。」ピンクの「16 時にしたい」の札。
// 2 「そこで Claude に、修正案を出せますか、と頼みました。」運用担当と Claude が出て、青い依頼の札。
// 3 「返事には、修正案が書かれています。」紫の返事の札。
// 4 「ところが、手順書は 15 時のままです。」手順書の札を囲む。
// 5 「どう頼めば、実際に直してもらえるでしょうか。」疑問の印。
import customer from "../assets/art/customer.png";
import robot from "../assets/art/robot.png";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Art, Appear, Box, colors, Pill, progress, Question, Stage, useBeats } from "./lib/kit";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats);
  const people = progress(at(2), 0, 0.5);
  return (
    <Stage>
      <Box
        x={600}
        y={130}
        w={720}
        h={170}
        lines={["delivery.md", "受付時刻  15 時"]}
        font={40}
        stroke={colors.blue}
        amount={progress(at(0), 0, 0.5)}
        focus={progress(at(4), 0.2, 0.3)}
      />
      <Pill
        x={1560}
        y={215}
        text="16 時にしたい"
        fill={colors.accent}
        font={36}
        amount={progress(at(1), 0, 0.4)}
      />
      <Appear x={280} y={680} amount={people}>
        <g transform="translate(-280 -680)">
          <Art src={customer} x={20} y={420} size={520} />
        </g>
      </Appear>
      <Appear x={1640} y={680} amount={people}>
        <g transform="translate(-1640 -680)">
          <Art src={robot} x={1380} y={420} size={520} />
        </g>
      </Appear>
      <Box
        x={600}
        y={400}
        w={720}
        h={130}
        lines={["修正案を出せますか"]}
        font={40}
        stroke={colors.blue}
        color={colors.blue}
        amount={progress(at(2), 0.4, 0.4)}
      />
      <Box
        x={600}
        y={580}
        w={720}
        h={130}
        lines={["案: 受付時刻を 16 時にする"]}
        font={36}
        stroke={colors.violet}
        color={colors.violet}
        amount={progress(at(3), 0, 0.4)}
      />
      <Question x={960} y={900} amount={progress(at(5), 0, 0.4)} size={140} />
    </Stage>
  );
}
