// 文と動きの対応 (左に評価のセットの表、右に待ち時間と費用の棒)
// 0 「例えば、返品の質問を 5 つ用意して、2 つの作りで比べます。」表の枠 (列の見出し 2 つ・質問 1〜5) が出る。
// (用語「評価」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 1 「1 回の呼び出しは、5 つのうち 4 つに正しく答えました。」左の列に緑の○が 4 つ、赤の✕が 1 つ。
// 2 「3 つの Claude の作りも、同じ 4 つに答えました。」右の列に同じ印。
// 3 「正しさが同じなら、増えたのは待ち時間と費用だけです。」右に待ち時間と費用の棒 (3 つの作りが長い)。
// 4 「この結果では、複雑にする理由がありません。」表の下に青の「単純な作りで足りる」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Label } from "./lib/figure";
import { Chip, colors, Cross, Ring } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const C1 = 640;
const C2 = 960;
const rows = [260, 370, 480, 590, 700];
const results = [true, true, true, false, true];

function Bar({
  y,
  w,
  color,
  label,
  amount,
}: {
  y: number;
  w: number;
  color: string;
  label: string;
  amount: number;
}) {
  return (
    <Appear amount={amount}>
      <text x={1240} y={y + 10} textAnchor="end" fontSize={26} fill={colors.ink}>
        {label}
      </text>
      <rect x={1270} y={y - 24} width={w} height={48} rx={12} fill={color} />
    </Appear>
  );
}

export default function Measure({ beats }: MotionProps) {
  const at = useBeats(beats, [4.2, 4.0, 3.4, 4.2, 3.0]);
  const head = progress(at(0), 0, 0.5);
  const m1 = (i: number) => progress(at(1), 0.3 + i * 0.25, 0.3);
  const m2 = (i: number) => progress(at(2), 0.2 + i * 0.2, 0.3);
  const bars = progress(at(3), 0.2, 0.5);
  return (
    <Stage>
      <Label x={C1} y={150} text="1 回の呼び出し" size={30} amount={head} />
      <Label x={C2} y={150} text="Claude 3 つ" size={30} amount={head} />
      <Appear amount={head}>
        {rows.map((y, i) => (
          <g key={y}>
            <text x={250} y={y + 10} textAnchor="middle" fontSize={28} fill={colors.ink}>
              {`質問 ${i + 1}`}
            </text>
            <line x1={120} x2={1100} y1={y + 55} y2={y + 55} stroke={colors.gray} strokeWidth={3} />
          </g>
        ))}
      </Appear>
      {rows.map((y, i) =>
        results[i] ? (
          <g key={y}>
            <Ring x={C1} y={y} size={26} amount={m1(i)} />
            <Ring x={C2} y={y} size={26} amount={m2(i)} />
          </g>
        ) : (
          <g key={y}>
            <Cross x={C1} y={y} size={22} amount={m1(i)} />
            <Cross x={C2} y={y} size={22} amount={m2(i)} />
          </g>
        ),
      )}
      <Label x={1560} y={230} text="待ち時間" size={30} amount={bars} />
      <Bar y={290} w={150} color={colors.gray} label="1 回" amount={bars} />
      <Bar y={355} w={460} color={colors.claude} label="3 つ" amount={bars} />
      <Label x={1560} y={490} text="費用" size={30} amount={bars} />
      <Bar y={550} w={150} color={colors.gray} label="1 回" amount={bars} />
      <Bar y={615} w={460} color={colors.claude} label="3 つ" amount={bars} />
      <Chip
        x={780}
        y={850}
        text="単純な作りで足りる"
        color={colors.app}
        solid
        amount={progress(at(4), 0.2, 0.4)}
      />
    </Stage>
  );
}
