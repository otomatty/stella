// 文と動きの対応 (左は問題と同じ状況、右に選択肢)
// 0 「答えは A です。」A に緑の○。左のアプリが実線になり、サーバーへ線が引かれる。
// 1 「MCP に対応したアプリなら、いまのサーバーにそのままつなげます。」左の線が残り、A の○を保つ。
// 2 「B と C は、約束があるのに、接続やサーバーを作り直しています。」B と C が薄くなり ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Box, colors } from "./lib/parts";
import { Choices } from "./lib/choices";
import { CaseView, lines } from "./lib/case";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 3.6, 4.0]);
  return (
    <Stage>
      <Box
        x={420}
        y={330}
        w={460}
        h={170}
        color={colors.server}
        title="注文状況サーバー"
        sub="MCP サーバー"
      />
      <CaseView linked={progress(at(0), 0.2, 0.6)} frame={progress(at(1), 0.2, 0.4)} />
      <Choices
        lines={lines}
        answer={progress(at(0))}
        rejects={[0, progress(at(2), 0.4, 0.3), progress(at(2), 1.8, 0.3)]}
      />
    </Stage>
  );
}
