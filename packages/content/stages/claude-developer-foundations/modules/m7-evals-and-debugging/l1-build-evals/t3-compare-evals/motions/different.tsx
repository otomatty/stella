// 文と動きの対応 (左右に二つの表)
// 0 「前のプロンプトは、五件の問い合わせで試しました。」左の表 (R01〜R05)。
// 1 「直したプロンプトは、別の五件で試しました。」右の表 (R11〜R15)。
// 2 「前は五件とも通り、後は四件が通りました。」結果の ○・✕ が出る。
// 3 「試した問い合わせが違うので、前と後は比べられません。」ピンクの枠で二つの id の列を囲み、下に「≠」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, Frame, progress, Stage, Table, useBeats } from "./lib/kit";

const cols = [
  { w: 140, head: "id" },
  { w: 340, head: "問い合わせ" },
  { w: 120, head: "結果", align: "middle" as const },
];
const left = ["返品の期限", "開封後の返品", "期限切れ", "注文番号なし", "英語の問い合わせ"];
const right = ["返品の送料", "交換", "領収書", "住所の変更", "キャンセル"];

export default function Different({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 3, 3.4, 3.6]);
  const res = (i: number, ok: boolean) => ({
    mark: (ok ? "ok" : "ng") as "ok" | "ng",
    a: progress(at(2), 0.2 + i * 0.3, 0.3),
  });
  return (
    <Stage>
      <Chip
        x={450}
        y={200}
        text="前のプロンプト"
        color={colors.soft}
        font={36}
        amount={progress(at(0), 0, 0.4)}
      />
      <Chip
        x={1470}
        y={200}
        text="直したプロンプト"
        color={colors.claude}
        solid
        font={36}
        amount={progress(at(1), 0, 0.4)}
      />
      <Table
        x={150}
        y={270}
        rowH={78}
        font={32}
        head={progress(at(0), 0.2, 0.3)}
        cols={cols}
        rows={left.map((t, i) => [{ t: `R0${i + 1}`, mono: true }, { t }, res(i, true)])}
        rowAmounts={left.map((_, i) => progress(at(0), 0.4 + i * 0.2, 0.3))}
      />
      <Table
        x={1170}
        y={270}
        rowH={78}
        font={32}
        head={progress(at(1), 0.2, 0.3)}
        cols={cols}
        rows={right.map((t, i) => [{ t: `R${11 + i}`, mono: true }, { t }, res(i, i !== 2)])}
        rowAmounts={right.map((_, i) => progress(at(1), 0.4 + i * 0.2, 0.3))}
      />
      <Frame x={142} y={262} w={156} h={482} amount={progress(at(3), 0.2, 0.3)} />
      <Frame x={1162} y={262} w={156} h={482} amount={progress(at(3), 0.2, 0.3)} />
      <Chip
        x={960}
        y={880}
        text="試した問い合わせが違う"
        color={colors.accent}
        solid
        font={44}
        amount={progress(at(3), 0.6, 0.4)}
      />
    </Stage>
  );
}
