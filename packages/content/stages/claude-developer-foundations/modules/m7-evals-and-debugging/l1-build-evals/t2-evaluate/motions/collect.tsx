// 文と動きの対応 (ケースの表)
// 0 「ケースは、実際の問い合わせから集めます。」表と、R01・R02 の 2 行 (普通) が出る。
// 1 「サポートの履歴や、報告された失敗が、材料になります。」上に二つの札。
// 2 「最初は、二十件から五十件の簡単なケースで十分です。」札「20〜50 件」。
// 3 「期限を過ぎた依頼のような、例外的な入力も入れます。」R03〜R05 の 3 行 (例外) が出て枠で囲む。
// 4 「本番の問い合わせに近い割合にします。」札「本番に近づける」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, progress, Stage, Table, useBeats } from "./lib/kit";

export default function Collect({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 4.2, 4.2, 4.2, 3.2]);
  const rowAmounts = [0, 1, 2, 3, 4].map((i) =>
    i < 2 ? progress(at(0), 0.3 + i * 0.4, 0.4) : progress(at(3), (i - 2) * 0.5, 0.4),
  );
  return (
    <Stage>
      <Chip
        x={560}
        y={150}
        text="サポートの履歴"
        color={colors.claude}
        font={34}
        amount={progress(at(1), 0, 0.4)}
      />
      <Chip
        x={1000}
        y={150}
        text="報告された失敗"
        color={colors.claude}
        font={34}
        amount={progress(at(1), 0.5, 0.4)}
      />
      <Chip
        x={1400}
        y={150}
        text="20〜50 件"
        color={colors.accent}
        solid
        font={34}
        amount={progress(at(2), 0, 0.4)}
      />
      <Table
        x={210}
        y={230}
        rowH={96}
        font={34}
        head={progress(at(0), 0, 0.3)}
        cols={[
          { w: 120, head: "id" },
          { w: 1180, head: "input" },
          { w: 200, head: "種類", align: "middle" },
        ]}
        rows={[
          [
            { t: "R01", mono: true },
            { t: "届いて 3 日です。返品できますか" },
            { t: "ふつう", color: colors.soft },
          ],
          [
            { t: "R02", mono: true },
            { t: "開封したあとでも、返品できますか" },
            { t: "ふつう", color: colors.soft },
          ],
          [
            { t: "R03", mono: true },
            { t: "届いて 20 日です。返品できますか" },
            { t: "例外", color: colors.accent, bold: true },
          ],
          [
            { t: "R04", mono: true },
            { t: "注文番号が分かりません。返品したいです" },
            { t: "例外", color: colors.accent, bold: true },
          ],
          [
            { t: "R05", mono: true },
            { t: "Can I return this book?" },
            { t: "例外", color: colors.accent, bold: true },
          ],
        ]}
        rowAmounts={rowAmounts}
        frames={[2, 3, 4].map((row) => ({
          row,
          amount: progress(at(3), 1.6, 0.3) * (1 - progress(at(4), 0, 0.3)),
        }))}
      />
      <Chip
        x={960}
        y={880}
        text="本番の問い合わせに近づける"
        color={colors.input}
        solid
        font={40}
        amount={progress(at(4), 0.2, 0.4)}
      />
    </Stage>
  );
}
