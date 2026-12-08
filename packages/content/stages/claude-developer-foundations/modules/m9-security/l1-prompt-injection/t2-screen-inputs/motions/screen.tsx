// 文と動きの対応 (やり方。term の文は beats に入らない)
// 0 「本処理の前に、小さいモデルを一つ置きます。」小さいモデルの箱が出る。
// 1 「小さいモデルに、入力を先に読ませます。」利用者の入力から箱へ矢印。
// 2 「答えは、構造化出力で「問題あり」か「問題なし」だけにします。」箱から 2 本の矢印と判定の札。
// (term) 「この教材では、この段をふるい分けと呼びます。」
// 3 「問題なしの入力だけが、本処理に進みます。」上の行に「本処理」と ○。
// 4 「問題ありの入力は、本処理に渡しません。」下の行に「渡さない」と ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { progress, Stage, useBeats } from "./lib/shared";
import { Arrow, Box, Check, Chip, colors, Cross } from "./lib/ui";

export default function Screen({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 2.6, 4.4, 2.8, 2.8]);
  return (
    <Stage>
      <Chip
        x={250}
        y={520}
        text="利用者の入力"
        color={colors.app}
        solid
        amount={progress(at(1), 0, 0.4)}
      />
      <Arrow from={{ x: 380, y: 520 }} to={{ x: 520, y: 520 }} draw={progress(at(1), 0.3, 0.5)} />
      <Box
        x={760}
        y={520}
        w={440}
        h={240}
        label="小さいモデル"
        color={colors.claude}
        amount={progress(at(0), 0.2, 0.5)}
      >
        <text y={12} textAnchor="middle" fontSize={34} fontWeight={600} fill={colors.ink}>
          ふるい分け
        </text>
      </Box>
      <Arrow from={{ x: 985, y: 460 }} to={{ x: 1225, y: 350 }} draw={progress(at(2), 0.4, 0.5)} />
      <Arrow from={{ x: 985, y: 580 }} to={{ x: 1225, y: 690 }} draw={progress(at(2), 0.4, 0.5)} />
      <Chip
        x={1330}
        y={350}
        text="問題なし"
        color={colors.green}
        amount={progress(at(2), 1.0, 0.4)}
      />
      <Chip
        x={1330}
        y={690}
        text="問題あり"
        color={colors.red}
        amount={progress(at(2), 1.6, 0.4)}
      />
      <Arrow from={{ x: 1430, y: 350 }} to={{ x: 1540, y: 350 }} draw={progress(at(3), 0.3, 0.4)} />
      <Chip
        x={1680}
        y={350}
        text="本処理"
        color={colors.claude}
        solid
        amount={progress(at(3), 0.4, 0.4)}
      />
      <Check x={1800} y={350} amount={progress(at(3), 0.9, 0.3)} size={20} />
      <Arrow from={{ x: 1430, y: 690 }} to={{ x: 1540, y: 690 }} draw={progress(at(4), 0.3, 0.4)} />
      <Chip
        x={1680}
        y={690}
        text="渡さない"
        color={colors.ink}
        amount={progress(at(4), 0.4, 0.4)}
      />
      <Cross x={1815} y={690} amount={progress(at(4), 0.9, 0.3)} size={16} />
    </Stage>
  );
}
