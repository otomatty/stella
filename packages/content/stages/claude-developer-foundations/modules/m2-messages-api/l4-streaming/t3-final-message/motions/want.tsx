// 文と動きの対応 (場面 → やりたいこと → 問い)
// 0 「注文サポートは、月ごとの問い合わせレポートを、Claude に書かせています。」ロボットと「レポート」の札。
// 1 「レポートは長いので、ストリーミングで受け取っています。」イベントの札が順に並ぶ。
// 2 「画面には出さず、書き終わったらファイルに保存するだけです。」ファイルの箱と、✕ の付いた画面。
// 3 「イベントを 1 つずつ組み立てずに、書き終わった応答だけを受け取りたいと思います。」札が薄くなり、まとまった応答の札からファイルへ矢印。
// 4 「どうすればよいでしょうか。」「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Robot } from "./lib/art";
import {
  Appear,
  Arrow,
  Chip,
  colors,
  Cross,
  MONO,
  progress,
  QuestionMark,
  Screen,
  Stage,
  useBeats,
} from "./lib/kit";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats, [5.0, 3.6, 4.2, 5.4, 2.0]);
  const dim = progress(at(3), 0, 0.5);
  return (
    <Stage>
      <Appear amount={progress(at(0), 0, 0.5)}>
        <Robot cx={260} bottom={960} size={520} />
      </Appear>
      <Chip
        x={260}
        y={480}
        text="月次レポート"
        color={colors.assistant}
        amount={progress(at(0), 0.8, 0.4)}
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <Appear
          key={i}
          x={520 + i * 180}
          y={540}
          amount={progress(at(1), 0.3 + i * 0.5, 0.35)}
          opacity={1 - 0.7 * dim}
        >
          <rect width={150} height={64} rx={14} fill={colors.gray} />
          <rect width={10} height={64} rx={5} fill={colors.assistant} />
          <text
            x={80}
            y={41}
            textAnchor="middle"
            fontSize={22}
            fontWeight={700}
            fontFamily={MONO}
            fill={colors.assistant}
          >
            event
          </text>
        </Appear>
      ))}
      <Screen
        x={700}
        y={140}
        w={430}
        h={230}
        amount={progress(at(2), 0, 0.4)}
        title="画面"
        font={30}
      />
      <Cross x={915} y={270} size={34} amount={progress(at(2), 0.4, 0.3)} />
      <Appear x={1470} y={470} amount={progress(at(2), 0.6, 0.4)}>
        <rect width={330} height={260} rx={20} fill="white" stroke={colors.ink} strokeWidth={5} />
        <text x={165} y={120} textAnchor="middle" fontSize={36} fontWeight={700} fill={colors.ink}>
          ファイル
        </text>
        <text
          x={165}
          y={174}
          textAnchor="middle"
          fontSize={28}
          fontWeight={600}
          fill={colors.assistant}
        >
          月次レポート
        </text>
      </Appear>
      <Appear x={560} y={720} amount={progress(at(3), 0.4, 0.5)}>
        <rect
          width={560}
          height={90}
          rx={18}
          fill="white"
          stroke={colors.accent}
          strokeWidth={5}
          strokeDasharray="12 8"
        />
        <text x={280} y={58} textAnchor="middle" fontSize={34} fontWeight={700} fill={colors.ink}>
          書き終わった応答
        </text>
      </Appear>
      <Arrow
        from={{ x: 1150, y: 765 }}
        to={{ x: 1440, y: 640 }}
        color={colors.accent}
        draw={progress(at(3), 1.2, 0.6)}
      />
      <QuestionMark x={1000} y={700} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
