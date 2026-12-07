// 文と動きの対応 (左にコード、右に結果の札)
// 0 「まず、Claude が答えるのに要る項目を、選びます。」3〜5 行目を明るくする。注文 1 件の札の上 3 行がピンクになる。
// 1 「選んだ項目だけを、新しい rows に写します。」2〜6 行目。札から rows の札へ矢印。
// 2 「content には、この rows を入れます。」7 行目。rows の札をピンクの枠で囲む。
// 3 「倉庫のコードや更新履歴は、Claude に届きません。」注文の札の残りの行が薄くなる。読む量の棒が短く伸びる。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { ContextBar, OrderSlip } from "./lib/extra";
import { Arrow, colors, Slip } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const orders = await listOrders(month);",
  "const rows = orders.map((o) => ({",
  "  order_id: o.id,",
  "  status: o.status,",
  "  delivery: o.deliveryDate,",
  "}));",
  "content: JSON.stringify(rows),",
];

export default function Pick({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.4, 3.0, 3.8]);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={1000}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2, 3, 4] },
          { at: beats[1].start, lines: [1, 2, 3, 4, 5] },
          { at: beats[2].start, lines: [6] },
          { at: beats[3].start, lines: [0, 1, 2, 3, 4, 5, 6] },
        ]}
        underlines={[{ line: 6, text: "rows", color: colors.app, from: beats[1].start }]}
      />
      <OrderSlip
        x={1500}
        y={130}
        keepGlow={progress(at(0), 0.3, 0.3) * (1 - progress(at(2), 0, 0.3))}
        frame={progress(at(0), 0.3, 0.3) * (1 - progress(at(1), 0, 0.3))}
        fade={progress(at(3), 0.2, 0.5)}
      />
      <Arrow
        from={{ x: 1500, y: 445 }}
        to={{ x: 1500, y: 575 }}
        color={colors.ink}
        draw={progress(at(1), 0.3, 0.5)}
      />
      <Slip
        x={1500}
        y={640}
        width={560}
        title="Claude に渡す結果 rows"
        titleColor={colors.app}
        rows={[
          { text: "order_id    A-1042" },
          { text: "status      shipped" },
          { text: "delivery    12/10" },
        ]}
        fontSize={28}
        border={colors.app}
        amount={progress(at(1), 0.6, 0.5)}
        frame={progress(at(2), 0.2, 0.4) * (1 - progress(at(3), 0, 0.3))}
      />
      <ContextBar
        x={1200}
        y={870}
        width={600}
        fill={0.18 * progress(at(3), 0.8, 0.8)}
        amount={progress(at(3), 0.6, 0.4)}
      />
    </Stage>
  );
}
