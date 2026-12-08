// 文と動きの対応 (表のループの行を 1 列ずつ出す)
// 0 「Agent SDK は、自社の基盤でループを動かします。」見出し Agent SDK と、ループの行の青い「自社」の札。
// 1 「Managed Agents は、ループを Anthropic が運用します。」見出し 2 つと、ループの行の紫の「Anthropic」の札 2 つ。
// 2 「長時間の作業を任せたいときは、こちらを選びます。」紫の札 2 つをピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Cell, Header, RowLabel } from "./lib/table";
import { progress, Stage, useBeats } from "./lib/shared";

export default function LoopOwner({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.8, 3.8]);
  const frame = progress(at(2), 0.4, 0.3);
  return (
    <Stage>
      <RowLabel y={500} text="ループの運用" amount={progress(at(0), 0, 0.4)} />
      <Header i={0} y={360} amount={progress(at(0), 0, 0.4)} />
      <Cell i={0} y={500} owner="own" amount={progress(at(0), 0.8, 0.4)} />
      <Header i={1} y={360} amount={progress(at(1), 0, 0.4)} />
      <Header i={2} y={360} amount={progress(at(1), 0.2, 0.4)} />
      <Cell i={1} y={500} owner="anthropic" amount={progress(at(1), 0.8, 0.4)} frame={frame} />
      <Cell i={2} y={500} owner="anthropic" amount={progress(at(1), 1.2, 0.4)} frame={frame} />
    </Stage>
  );
}
