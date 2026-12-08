import type { MotionProps } from "../../../../../../../remotion/motions";
import { Box, Choices, colors, progress, Record, Stage, useBeats } from "./lib/kit";
import { items } from "./lib/choices";

export default function Quiz({ beats }: MotionProps) {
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
        amount={progress(at(0), 0, 0.5)}
      />
      <Record
        x={110}
        y={470}
        w={900}
        title="次のリクエストの記録"
        font={34}
        amount={progress(at(1), 0, 0.5)}
        rows={[
          { text: "user: 質問", color: colors.blue },
          { text: "圧縮結果のブロック: なし", color: colors.violet },
        ]}
      />
      <Choices
        items={items}
        answer={0}
        amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))}
      />
    </Stage>
  );
}
