// 文と動きの対応 (時間の流れを横に並べ、ルールが読み込まれる所に札を置く)
// 0 「paths を書いたルールは、在庫のテストを扱うときに読み込まれます。」見出し 3 つ (起動・商品説明文を直す・在庫のテストを読む)。「paths あり」の段の 3 つ目に青の札。ピンクの枠。
// 1 「商品説明文を直している間は、まだ読み込まれません。」「paths あり」の段の 1・2 つ目に赤の✕。
// 2 「paths を書かないルールは、起動のときから読み込まれています。」「paths なし」の段 (紫) の 1〜3 つ目に札。
// 3 「圧縮のあとは、対象のファイルをまた扱うと、読み直されます。」見出し 2 つ (圧縮のあと・テストをまた読む) が増える。「paths なし」の段は札が続く。「paths あり」の段は 4 つ目が✕、5 つ目が青の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, Cross, Label } from "./lib/parts";
import { Board, colors } from "./lib/shared";

const HEADS = ["起動", "商品説明文を直す", "在庫のテストを読む", "圧縮のあと", "テストをまた読む"];
const CX = (i: number) => 528 + i * 296;
const HEAD_Y = 340;
const A_Y = 520;
const B_Y = 700;
const TEXT = "読み込み済み";
const CW = 24 * 6 + 40;

export default function WhenLoaded({ beats }: MotionProps) {
  return (
    <Board
      beats={beats}
      items={[
        ...HEADS.map((h, i) => ({
          show: i < 3 ? 0 : 3,
          children: (
            <Label x={CX(i)} y={HEAD_Y} text={h} anchor="middle" font={24} color={colors.muted} />
          ),
        })),
        {
          show: 0,
          children: (
            <Label
              x={60}
              y={B_Y + 10}
              text="paths あり"
              font={30}
              color={colors.blue}
              weight={700}
            />
          ),
        },
        {
          show: 0,
          delay: 0.2,
          ring: { box: [CX(2) - CW / 2, B_Y - 26, CW, 52], from: 0, to: 1, r: 26 },
          children: <Chip x={CX(2)} y={B_Y} text={TEXT} fill={colors.blue} font={24} />,
        },
        ...[0, 1].map((i) => ({
          show: 1,
          delay: i * 0.2,
          children: <Cross x={CX(i)} y={B_Y} s={18} />,
        })),
        {
          show: 2,
          children: (
            <Label
              x={60}
              y={A_Y + 10}
              text="paths なし"
              font={30}
              color={colors.violet}
              weight={700}
            />
          ),
        },
        ...[0, 1, 2].map((i) => ({
          show: 2,
          delay: 0.2 + i * 0.2,
          children: <Chip x={CX(i)} y={A_Y} text={TEXT} fill={colors.violet} font={24} />,
        })),
        {
          show: 3,
          children: <Chip x={CX(3)} y={A_Y} text={TEXT} fill={colors.violet} font={24} />,
        },
        {
          show: 3,
          delay: 0.2,
          children: <Chip x={CX(4)} y={A_Y} text={TEXT} fill={colors.violet} font={24} />,
        },
        { show: 3, children: <Cross x={CX(3)} y={B_Y} s={18} /> },
        {
          show: 3,
          delay: 0.5,
          ring: { box: [CX(4) - CW / 2, B_Y - 26, CW, 52], from: 3, r: 26 },
          children: <Chip x={CX(4)} y={B_Y} text={TEXT} fill={colors.blue} font={24} />,
        },
      ]}
    />
  );
}
