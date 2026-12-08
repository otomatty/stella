// 文と動きの対応 (評価のセット。例の表)
// (評価のセットを呼ぶ文は用語の表示で、部品の文には数えない。見出しと 1 行目は場面の頭に出る)
// 0 「評価のセットは、実際の問いに期待する答えを添えた例の集まりです。」2 列の見出し「問い」「期待する答え」と、1 行目 (期限の問い) が出る。
// 0 「資料にない問いにも、期待する答えを決めておきます。」2 行目 (資料にない送料の問い → 決まった返事) が出る。
// 1 「決まった返事を返せたかを、例ごとに確かめます。」行ごとに緑の○が付く。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, Mark } from "./lib/kit";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const rows = [
  { q: ["返品は、いつまで", "できますか"], a: ["30 日以内です"] },
  { q: ["規約にない質問"], a: ["資料に該当する", "記載がありません"] },
];
const Y = [400, 640];

export default function EvalSet({ beats }: MotionProps) {
  const at = useBeats(beats, [2.6, 2.6]);
  const time = useSeconds();
  return (
    <Stage>
      <Appear x={560} y={240} amount={progress(time, 0.3, 0.4)}>
        <text textAnchor="middle" fontSize={34} fontWeight={700} fill={colors.blue}>
          問い
        </text>
      </Appear>
      <Appear x={1400} y={240} amount={progress(time, 0.5, 0.4)}>
        <text textAnchor="middle" fontSize={34} fontWeight={700} fill={colors.violet}>
          期待する答え
        </text>
      </Appear>
      {rows.map((row, i) => {
        const shown = i === 0 ? progress(time, 0.7, 0.45) : progress(at(0), 0, 0.45);
        return (
          <g key={row.q.join("")}>
            <Appear x={560} y={Y[i]} amount={shown}>
              <rect x={-300} y={-70} width={600} height={140} rx={18} fill={colors.blue} />
              {row.q.map((line, r) => (
                <text
                  key={line}
                  y={11 + (r - (row.q.length - 1) / 2) * 46}
                  textAnchor="middle"
                  fontSize={34}
                  fontWeight={600}
                  fill="white"
                >
                  {line}
                </text>
              ))}
            </Appear>
            <Arrow x1={880} y1={Y[i]} x2={1000} y2={Y[i]} amount={shown} />
            <Appear x={1400} y={Y[i]} amount={shown}>
              <rect x={-380} y={-70} width={760} height={140} rx={18} fill={colors.violet} />
              {row.a.map((line, r) => (
                <text
                  key={line}
                  y={11 + (r - (row.a.length - 1) / 2) * 46}
                  textAnchor="middle"
                  fontSize={34}
                  fontWeight={600}
                  fill="white"
                >
                  {line}
                </text>
              ))}
            </Appear>
            <Appear x={1830} y={Y[i]} amount={progress(at(1), i * 0.5, 0.4)}>
              <Mark ok r={30} />
            </Appear>
          </g>
        );
      })}
    </Stage>
  );
}
