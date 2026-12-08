// 問題の場面。左に状況 (動いているサーバーと、これから作るアプリ)、右に選択肢。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { Box, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";
import { CaseView, lines } from "./lib/case";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.0, 2.0]);
  return (
    <Stage>
      <g opacity={progress(at(0), 0, 0.4)}>
        <Box
          x={420}
          y={330}
          w={460}
          h={170}
          color={colors.server}
          title="注文状況サーバー"
          sub="MCP サーバー"
        />
      </g>
      <CaseView app={progress(at(1), 0.2, 0.5)} />
      <Choices lines={lines} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
