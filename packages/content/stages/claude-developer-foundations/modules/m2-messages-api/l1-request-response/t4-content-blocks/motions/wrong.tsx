// 文と動きの対応 (左にコード、右に図)
// 0 「受け取った応答の content は、こうなっています。」 右に content の枠と 3 つのブロックが出る。
// 1 「先頭の要素の text を、画面に出してみます。」 コードの枠が出て 1 行目を明るくし、[0] に紫の下線。1 つ目のブロックをピンクの枠で囲む。
// 2 「先頭のブロックは type が thinking で、text がありません。」 画面に何も出ず、赤い ✕ が出る。
// 3 「次の要素を読むと、文は 1 つしか出ません。」 [0] を [1] に書き換え、2 つ目のブロックを囲む。画面に 1 つ目の文が出る。
// 4 「位置で決めて読むと、もう 1 つの文を取りこぼします。」 3 つ目のブロックを点線で囲む。画面の 2 行目は空のまま (点線の枠)。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  BlockCard,
  ContentFrame,
  Diagram,
  StaffScreen,
  useBeatProgress,
  useSeconds,
  violet,
  blue,
} from "./lib/parts";

export default function Wrong({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  const p0 = progress(0);
  const paneOn = progress(1, 0.3);
  const ring1 = progress(1, 0.3, 0.3) * (1 - progress(3, 0.3));
  const cross = progress(2, 0.3) * (1 - progress(3, 0.3));
  const ring2 = progress(3, 0.3);
  const first = progress(3, 0.3, 0.3);
  const dashed = progress(4, 0.3);
  return (
    <Diagram>
      <g opacity={paneOn}>
        <CodePane
          lines={["const text = response.content[0].text;"]}
          x={24}
          y={420}
          width={976}
          time={time}
          lit={[{ at: beats[1].start, lines: [0] }]}
          underlines={[
            { line: 0, text: "[0]", color: violet, from: beats[1].start, to: beats[3].start },
          ]}
          swaps={[{ line: 0, to: "const text = response.content[1].text;", at: beats[3].start }]}
        />
      </g>
      <ContentFrame show={p0} />
      <BlockCard index={0} show={p0} ring={ring1} />
      <BlockCard index={1} show={p0} ring={ring2 * (1 - progress(4, 0.3))} />
      <BlockCard index={2} show={p0} dashed={dashed} />
      <StaffScreen
        lines={[{ text: "期限は金曜です。", show: first, color: blue }]}
        cross={cross}
        ghost={dashed}
      />
    </Diagram>
  );
}
