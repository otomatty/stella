// 文と動きの対応 (左に通常の請求、右にバッチの請求の枠)
// 0 「夜の分類は、通常の料金で送っています。」左に「通常の料金」の請求の枠が出る。
// 1 「1 晩の費用は、入力が 60 ドル、出力が 20 ドルです。」入力・出力・合計の行が順に出る。
// 2 「急ぎではないので、費用を下げたいと思います。」右にバッチの請求の破線の枠が出る。
// 3 「バッチで送ると、いくらになるでしょうか。」右の枠に、ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 通常 [240,300,560,440]、バッチ [1120,300,560,440]
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors } from "./lib/parts";
import { Invoice } from "./lib/invoice";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [2.6, 4.2, 3.2, 2.4]);
  return (
    <Stage>
      <Invoice
        x={520}
        y={520}
        title="通常の料金"
        color={colors.blue}
        input="60 ドル"
        output="20 ドル"
        total="80 ドル"
        amount={progress(at(0), 0, 0.5)}
        rows={[progress(at(1), 0.2, 0.4), progress(at(1), 1.0, 0.4)]}
        totalAmount={progress(at(1), 1.8, 0.4)}
      />
      <Arrow x1={860} x2={1060} y={520} amount={progress(at(2), 0, 0.5)} />
      <Invoice
        x={1400}
        y={520}
        title="バッチ"
        color={colors.violet}
        input="?"
        output="?"
        total="?"
        dashed
        amount={progress(at(2), 0.3, 0.5)}
        rows={[progress(at(3), 0, 0.4), progress(at(3), 0.2, 0.4)]}
        totalAmount={progress(at(3), 0.4, 0.4)}
      />
    </Stage>
  );
}
