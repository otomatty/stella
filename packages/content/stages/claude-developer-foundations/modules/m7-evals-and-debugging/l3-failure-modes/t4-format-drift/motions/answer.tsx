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
        lines={["配送番号と状態を集計する"]}
        font={38}
        stroke={colors.violet}
      />
      <Record
        x={110}
        y={470}
        w={900}
        title="応答の記録"
        font={34}
        rows={[
          { text: "項目名が変わる応答", color: colors.blue, focus: progress(at(1), 0, 0.4) },
          { text: "前置きが付く応答", color: colors.blue },
        ]}
      />
      <Choices
        items={items}
        answer={1}
        answerAmount={progress(at(0), 0, 0.4)}
        rejects={[progress(at(2), 0, 0.4), 0, progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
