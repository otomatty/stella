// 文と動きの対応 (左にコード、右に結果と Claude の読む量)
// 0 「いまのコードは、調べた注文を、そのまま content に入れます。」5 行目を明るくする。
// 1 「1 件の注文には、倉庫のコードや更新履歴も入っています。」注文 1 件の札が出る。
// 2 「Claude が使うのは、注文番号と状態と届く日だけです。」札の上 3 行がピンクになる。
// 3 「残りの項目も、Claude は 1 つずつ読みます。」札から読む量の棒へ矢印。棒が半分まで伸びる。
// 4 「読む量が増えるほど、限られたコンテキストを、不要な情報に使います。」棒が満ちる。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { ContextBar, OrderSlip } from "./lib/extra";
import { Arrow, colors } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const orders = await listOrders(month);",
  "return {",
  '  type: "tool_result",',
  "  tool_use_id: block.id,",
  "  content: JSON.stringify(orders),",
  "};",
];

export default function All({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.8, 3.8, 3.2, 4.4]);
  const time = useSeconds();
  const fill = 0.5 * progress(at(3), 0.6, 1.2) + 0.5 * progress(at(4), 0.2, 1.4);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={1000}
        fontSize={30}
        time={time}
        lit={[{ at: beats[0].start, lines: [4] }]}
        underlines={[{ line: 4, text: "orders", color: colors.app, from: beats[0].start }]}
      />
      <OrderSlip
        x={1500}
        y={170}
        amount={progress(at(1), 0.2, 0.5)}
        keepGlow={progress(at(2), 0.1, 0.3) * (1 - progress(at(3), 0, 0.3))}
        frame={progress(at(2), 0.1, 0.3) * (1 - progress(at(3), 0, 0.3))}
      />
      <Arrow
        from={{ x: 1500, y: 500 }}
        to={{ x: 1500, y: 770 }}
        color={colors.ink}
        draw={progress(at(3), 0.2, 0.5)}
      />
      <ContextBar
        x={1200}
        y={820}
        width={600}
        fill={fill}
        amount={progress(at(3), 0.2, 0.4)}
        color={fill > 0.85 ? colors.error : colors.claude}
      />
    </Stage>
  );
}
