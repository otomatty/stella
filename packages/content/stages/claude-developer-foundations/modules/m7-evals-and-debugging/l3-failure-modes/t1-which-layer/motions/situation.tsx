// 文と動きの対応 (場面 → やりたいこと → 問い)
// 0 「注文サポートの画面に、返事が空のままの問い合わせがあります。」利用者と、空の返事の札。
// 1 「監視は、HTTP の 5xx だけを数えています。」監視の札 (青)。
// 2 「この問い合わせでは、警報が鳴っていません。」警報の札を囲む。
// 3 「失敗の記録を、種類で分けて調べたいと思います。」失敗の記録の札から、空の枠が 2 つに分かれる。
// 4 「最初に、何を見ればよいでしょうか。」疑問の印。
import customer from "../assets/art/customer.png";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  Art,
  Box,
  colors,
  Pill,
  progress,
  Question,
  Stage,
  useBeats,
} from "./lib/kit";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats);
  const slots = progress(at(3), 0.4, 0.5);
  return (
    <Stage>
      <Appear x={360} y={650} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-360 -650)">
          <Art src={customer} x={40} y={330} size={640} />
          <rect
            x={300}
            y={690}
            width={120}
            height={64}
            rx={14}
            fill="white"
            stroke={colors.violet}
            strokeWidth={4}
            strokeDasharray="8 6"
          />
        </g>
      </Appear>
      <Box
        x={60}
        y={150}
        w={560}
        h={110}
        lines={["返事が空のままの", "問い合わせ"]}
        font={30}
        stroke={colors.violet}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Box
        x={760}
        y={200}
        w={480}
        h={190}
        lines={["監視", "5xx の数  0"]}
        font={34}
        stroke={colors.blue}
        color={colors.blue}
        amount={progress(at(1), 0, 0.5)}
      />
      <Pill
        x={1000}
        y={500}
        text="警報は鳴らない"
        fill={colors.gray}
        color={colors.ink}
        font={32}
        amount={progress(at(2), 0, 0.4)}
        focus={progress(at(2), 0.2, 0.3)}
      />
      <Box
        x={1340}
        y={160}
        w={480}
        h={230}
        lines={[""]}
        font={32}
        amount={progress(at(3), 0, 0.5)}
      />
      <text
        x={1580}
        y={212}
        textAnchor="middle"
        fontSize={32}
        fontWeight={600}
        fill={colors.ink}
        opacity={progress(at(3), 0, 0.5)}
      >
        失敗の記録
      </text>
      {[0, 1, 2].map((row) => (
        <rect
          key={row}
          x={1380}
          y={260 + row * 40}
          width={400 - row * 90}
          height={14}
          rx={7}
          fill={colors.gray}
          opacity={progress(at(3), 0.1, 0.4)}
        />
      ))}
      <Arrow x1={1470} y1={400} x2={1450} y2={520} amount={slots} />
      <Arrow x1={1690} y1={400} x2={1710} y2={520} amount={slots} />
      <Box x={1340} y={540} w={220} h={130} lines={[""]} dashed amount={slots} />
      <Box x={1600} y={540} w={220} h={130} lines={[""]} dashed amount={slots} />
      <Question x={1580} y={900} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
