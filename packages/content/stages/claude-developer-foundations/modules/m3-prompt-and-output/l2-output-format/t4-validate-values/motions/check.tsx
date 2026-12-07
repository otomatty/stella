// 文と動きの対応 (左にコード、右に 3 件の結果)
// 0 「まず、台帳に、その注文番号があるかを調べます。」2〜3 行目を明るくし、3 件の札が出る。
// 1 「Z-9999 は台帳になく、ここで止まります。」3 行目を明るくし、3 件目に赤の✕と理由。
// 2 「次に、個数が 1 以上で、買った数以下かを確かめます。」4 行目を明るくする。
// 3 「5 個は、買った 2 個を超えるので、止まります。」5 行目を明るくし、2 件目に赤の✕と理由。
// (用語「値の検証」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 4 「どちらも通った 1 個だけが、受付に渡ります。」7 行目を明るくし、1 件目に緑の○と理由。
// 5 「最初の 3 件のうち、受付に渡るのは 1 件だけです。」1 件目をピンクで囲み、ほかを薄くする。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { JsonCard } from "./lib/cards";
import { Stage, colors, progress, useBeats, useTime } from "./lib/kit";

const lines = [
  "const { order_id, quantity } = data;",
  "const order = ledger.get(order_id);",
  'if (!order) return { ok: false, ask: "order" };',
  "if (quantity < 1 || quantity > order.qty) {",
  '  return { ok: false, ask: "quantity" };',
  "}",
  "return { ok: true, data };",
];
const ys = [260, 470, 680];

export default function Check({ beats }: MotionProps) {
  const at = useBeats(beats, 3);
  const time = useTime();
  const last = progress(at(5), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={330}
        width={976}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1, 2] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [6] },
          { at: beats[5].start, lines: [2, 4, 6] },
        ]}
        underlines={[
          { line: 1, text: "ledger", color: colors.assistant, from: beats[0].start },
          { line: 3, text: "order.qty", color: colors.assistant, from: beats[2].start },
        ]}
      />
      <JsonCard
        x={1450}
        y={ys[0]}
        w={820}
        index={0}
        amount={progress(at(0), 0.2, 0.4)}
        verdict={progress(at(4), 0.3, 0.4)}
        ok
        reason={progress(at(4), 0.3, 0.4) > 0.5 ? "受付に渡す" : ""}
        frame={last}
      />
      <JsonCard
        x={1450}
        y={ys[1]}
        w={820}
        index={1}
        amount={progress(at(0), 0.6, 0.4)}
        verdict={progress(at(3), 0.3, 0.4)}
        reason={progress(at(3), 0.3, 0.4) > 0.5 ? "買った 2 個を超えている" : ""}
        dim={last}
      />
      <JsonCard
        x={1450}
        y={ys[2]}
        w={820}
        index={2}
        amount={progress(at(0), 1.0, 0.4)}
        verdict={progress(at(1), 0.3, 0.4)}
        reason={progress(at(1), 0.3, 0.4) > 0.5 ? "台帳に注文がない" : ""}
        dim={last}
      />
    </Stage>
  );
}
