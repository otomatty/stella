// 文と動きの対応 (結果の表)
// 0 「評価のセットができたら、全ケースを自動で回します。」表の 6 行 (id・期待する語・返答) が順に出る。
// 1 「返答に、期待する語があるかを、コードで確かめます。」返答の中の期待する語がピンクになる。
// 2 「結果は、ケースごとの表になります。」結果の列に ○・✕ が順に出る。
// 3 「合格は、六件のうち四件です。」下に「4 / 6 件」の札。
// 4 「落ちたケースが、直す手がかりです。」R03・R04 の行をピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, progress, Stage, Table, useBeats, type Cell } from "./lib/kit";

const data = [
  ["R01", "14 日", ["到着後 ", "14 日", " 以内なら返品できます"], "ok"],
  ["R02", "14 日", ["", "14 日", " 以内にご連絡ください"], "ok"],
  ["R03", "14 日", ["期限は 30 日です", "", ""], "ng"],
  ["R04", "注文番号", ["お名前を教えてください", "", ""], "ng"],
  ["R05", "14 日", ["到着後 ", "14 日", " 以内が期限です"], "ok"],
  ["R06", "14 日", ["返品は ", "14 日", " 以内に受け付けます"], "ok"],
] as const;

export default function Run({ beats }: MotionProps) {
  const at = useBeats(beats, [4, 3.4, 3.4, 3, 3.4]);
  const hit = progress(at(1), 0.2, 0.5);
  const rows: Cell[][] = data.map(([id, key, , result], i) => [
    { t: id, mono: true },
    { t: key, color: colors.accent, bold: true, a: progress(at(1), 0.1, 0.4) },
    { t: "" },
    { mark: result, a: progress(at(2), 0.2 + i * 0.35, 0.3) },
  ]);
  return (
    <Stage>
      <Table
        x={240}
        y={150}
        rowH={92}
        font={32}
        head={progress(at(0), 0, 0.3)}
        cols={[
          { w: 120, head: "id" },
          { w: 260, head: "key_phrase" },
          { w: 880, head: "返答" },
          { w: 180, head: "結果", align: "middle" },
        ]}
        rows={rows}
        rowAmounts={data.map((_, i) => progress(at(0), 0.2 + i * 0.4, 0.4))}
        frames={[2, 3].map((row) => ({ row, amount: progress(at(4), 0, 0.3) }))}
      />
      {data.map(([id, , parts], i) => {
        const y = 150 + (i + 1) * 92 + 8 + 56;
        return (
          <g key={id} opacity={progress(at(0), 0.4 + i * 0.4, 0.4)}>
            <text x={240 + 120 + 260 + 22} y={y} fontSize={32} fill={colors.ink}>
              {parts[0]}
              <tspan fontWeight={700} fill={hit > 0.5 ? colors.accent : colors.ink}>
                {parts[1]}
              </tspan>
              {parts[2]}
            </text>
          </g>
        );
      })}
      <Chip
        x={960}
        y={870}
        text="4 / 6 件が合格"
        color={colors.input}
        solid
        font={44}
        amount={progress(at(3), 0.2, 0.4)}
      />
    </Stage>
  );
}
