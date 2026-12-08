// 文と動きの対応 (situation の 2 つの請求を引き継ぎ、矢印の「半額」札と、バッチ側の数が埋まる)
// 0 「バッチの料金は、通常の半額です。」矢印の上に「半額」の紫の札が出る。
// 1 「入力も出力も、どちらも半額です。」通常の入力・出力の行がピンクの枠で光る。
// 2 「入力の 60 ドルは、30 ドルになります。」バッチの入力が 30 ドルになる。
// 3 「出力の 20 ドルは、10 ドルになります。」バッチの出力が 10 ドルになる。
// 4 「合わせて、80 ドルが 40 ドルです。」バッチの合計が 40 ドルになり、枠がピンクになる。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, Pill } from "./lib/parts";
import { Invoice } from "./lib/invoice";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Reveal({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 2.6, 3.0, 3.0, 3.2]);
  const input = progress(at(2), 0, 0.4);
  const output = progress(at(3), 0, 0.4);
  const total = progress(at(4), 0, 0.4);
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
        frame={progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <Arrow x1={860} x2={1060} y={520} />
      <Pill
        x={960}
        y={430}
        text="半額"
        font={40}
        fill={colors.violet}
        color="white"
        amount={progress(at(0), 0, 0.5)}
      />
      <Invoice
        x={1400}
        y={520}
        title="バッチ"
        color={colors.violet}
        input={input > 0.5 ? "30 ドル" : "?"}
        output={output > 0.5 ? "10 ドル" : "?"}
        total={total > 0.5 ? "40 ドル" : "?"}
        frame={total}
        dashed={total === 0}
      />
    </Stage>
  );
}
