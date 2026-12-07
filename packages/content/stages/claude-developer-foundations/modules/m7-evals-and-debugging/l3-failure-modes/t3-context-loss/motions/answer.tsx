import type { MotionProps } from "../../../../../../../remotion/motions";
import { Box, Choices, colors, progress, Record, Stage, useBeats } from "./lib/kit";
import { items } from "./lib/choices";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Box
        x={110}
        y={230}
        w={900}
        h={130}
        lines={["圧縮のあとだけ、金曜の条件が消える"]}
        font={36}
        stroke={colors.violet}
      />
      <Record
        x={110}
        y={470}
        w={900}
        title="次のリクエストの記録"
        font={34}
        rows={[
          { text: "user: 質問", color: colors.blue },
          {
            text: "圧縮結果のブロック: なし",
            color: colors.violet,
            focus: progress(at(1), 0, 0.4),
          },
        ]}
      />
      <Choices
        items={items}
        answer={0}
        answerAmount={progress(at(0), 0, 0.4)}
        rejects={[0, progress(at(2), 0, 0.4), progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
