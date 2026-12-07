// 文と動きの対応 (3 段階の印)
// 0 「試験ガイドのスキルを、1 つずつ説明してみます。」「スキル」の札が出る。
// (「この確認を、自己評価と呼びます。」は用語を重ねる文で、この部品の beats には入らない。以降の番号は beats の添字)
// 1 「場面を挙げて、選ぶ対応と理由を言えたら、「説明できる」です。」1 行目が出る。
// 2 「対応の候補は浮かぶのに、理由を言えないなら、「あいまい」です。」2 行目が出る。
// 3 「最初に何を確かめるか浮かばないなら、「知らない」です。」3 行目が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { LEVELS } from "./lib/levels";
import { Card, Chip, colors, Txt } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const ROWS = [
  { level: LEVELS.ok, text: "場面を挙げて、選ぶ対応と理由を言える" },
  { level: LEVELS.vague, text: "対応の候補は浮かぶが、理由を言えない" },
  { level: LEVELS.none, text: "最初に何を確かめるかが浮かばない" },
];

export default function Marks({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 5.2, 5.6, 5.0]);
  return (
    <Stage>
      <Card x={960} y={190} w={560} h={120} amount={progress(at(0), 0, 0.5)} color={colors.violet}>
        <Txt y={14} size={50}>
          試験ガイドのスキル
        </Txt>
      </Card>
      {ROWS.map((row, i) => (
        <Appear key={row.level.label} x={0} y={0} amount={progress(at(i + 1), 0, 0.5)}>
          <rect x={160} y={340 + i * 190} width={1600} height={150} rx={24} fill={colors.soft} />
          <Chip
            x={470}
            y={415 + i * 190}
            text={row.level.label}
            font={48}
            color={row.level.color}
            solid
          />
          <Txt x={800} y={430 + i * 190} size={44} anchor="start">
            {row.text}
          </Txt>
        </Appear>
      ))}
    </Stage>
  );
}
