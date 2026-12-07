// 文と動きの対応 (ほかに確かめる場所)
// 0 「圧縮結果が履歴に入っていても、確かめる場所が残っています。」左の見出しの札が 2 枚出る。
// 1 「一つは、要約に、金曜の指示が残っているかです。」上の行を囲む。
// 2 「もう一つは、古いツール結果が削除されていないかです。」下の行を囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Box, colors, progress, Stage, useBeats } from "./lib/kit";

export default function OtherPlaces({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Box
        x={110}
        y={260}
        w={520}
        h={140}
        lines={["要約"]}
        font={40}
        stroke={colors.violet}
        color={colors.violet}
        amount={progress(at(0), 0, 0.4)}
      />
      <Box
        x={700}
        y={260}
        w={1110}
        h={140}
        lines={["「金曜は受付を早く締める」は残っているか"]}
        font={38}
        amount={progress(at(1), 0, 0.4)}
        focus={progress(at(1), 0.2, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <Box
        x={110}
        y={520}
        w={520}
        h={140}
        lines={["古いツール結果"]}
        font={40}
        stroke={colors.violet}
        color={colors.violet}
        amount={progress(at(0), 0.3, 0.4)}
      />
      <Box
        x={700}
        y={520}
        w={1110}
        h={140}
        lines={["削除されていないか"]}
        font={38}
        amount={progress(at(2), 0, 0.4)}
        focus={progress(at(2), 0.2, 0.3)}
      />
    </Stage>
  );
}
