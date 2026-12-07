// 文と動きの対応 (表にツールの行を足す)
// (用語「サンドボックス」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 0 「Agent SDK では、ツールもその基盤の中で動きます。」Agent SDK の列のツールの行に青の札。
//   (用語「サンドボックス」)
// 1 「クラウド環境では、ツールも Anthropic のサンドボックスで動きます。」クラウド環境の列のツールの行に紫の札。
// 2 「自社のサンドボックスでは、ツールを自社の worker が実行します。」自社のサンドボックスの列のツールの行に青の札。
// 3 「その場合も、ループは Anthropic が運用します。」自社のサンドボックスの列のループの札をピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Cell, Header, RowLabel } from "./lib/table";
import { progress, Stage, useBeats } from "./lib/shared";

export default function ToolOwner({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 4.6, 4.4, 3.4]);
  return (
    <Stage>
      <RowLabel y={500} text="ループの運用" />
      <RowLabel y={660} text="ツールの実行" amount={progress(at(0), 0, 0.4)} />
      {[0, 1, 2].map((i) => (
        <Header key={i} i={i} y={360} />
      ))}
      <Cell i={0} y={500} owner="own" />
      <Cell i={1} y={500} owner="anthropic" />
      <Cell i={2} y={500} owner="anthropic" frame={progress(at(3), 0.3, 0.3)} />
      <Cell i={0} y={660} owner="own" amount={progress(at(0), 0.6, 0.4)} />
      <Cell i={1} y={660} owner="anthropic" amount={progress(at(1), 0.6, 0.4)} />
      <Cell i={2} y={660} owner="own" amount={progress(at(2), 0.6, 0.4)} />
    </Stage>
  );
}
