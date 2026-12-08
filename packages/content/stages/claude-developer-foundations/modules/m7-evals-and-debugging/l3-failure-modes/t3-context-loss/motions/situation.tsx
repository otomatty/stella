// 文と動きの対応 (場面 → やりたいこと → 問い)
// 0 「利用者は、会話の途中で、金曜は受付を早く締める、と伝えました。」履歴の札が 4 枚出る。1 枚目 (青い枠) が金曜の条件。
// 1 「会話が長くなったので、アプリが履歴を圧縮しました。」履歴の札が薄くなり、下に紫の「圧縮結果」の札。
// 2 「圧縮のあと、案内に金曜の条件が出なくなりました。」Claude が出て、案内の札「金曜の条件なし」。
// 3 「条件が消えた場所を、履歴からたどって探したいと思います。」案内の札を囲む。
// 4 「どこから調べればよいでしょうか。」疑問の印。
import robot from "../assets/art/robot.png";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, Art, Box, colors, progress, Question, Stage, useBeats } from "./lib/kit";

const cards = [
  "利用者: 金曜は受付を早く締める",
  "Claude: 承知しました",
  "利用者: 返品の期限は?",
  "Claude: 14 日です",
];

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats);
  const fold = progress(at(1), 0, 0.5);
  return (
    <Stage>
      {cards.map((line, i) => (
        <Box
          key={line}
          x={110}
          y={140 + i * 110}
          w={700}
          h={92}
          lines={[line]}
          font={32}
          stroke={i === 0 ? colors.blue : colors.gray}
          color={i === 0 ? colors.blue : colors.ink}
          amount={progress(at(0), i * 0.35, 0.4)}
          opacity={1 - 0.65 * fold}
        />
      ))}
      <Arrow x1={460} y1={590} x2={460} y2={650} amount={fold} />
      <Box
        x={110}
        y={670}
        w={700}
        h={120}
        lines={["圧縮結果 (要約)"]}
        font={36}
        stroke={colors.violet}
        color={colors.violet}
        amount={fold}
      />
      <Appear x={1500} y={560} amount={progress(at(2), 0, 0.5)}>
        <g transform="translate(-1500 -560)">
          <Art src={robot} x={1260} y={330} size={480} />
        </g>
      </Appear>
      <Box
        x={1100}
        y={150}
        w={720}
        h={130}
        lines={["案内: 金曜の条件なし"]}
        font={38}
        stroke={colors.violet}
        amount={progress(at(2), 0.3, 0.4)}
        focus={progress(at(3), 0, 0.4)}
      />
      <Question x={1500} y={900} amount={progress(at(4), 0, 0.4)} size={130} />
    </Stage>
  );
}
