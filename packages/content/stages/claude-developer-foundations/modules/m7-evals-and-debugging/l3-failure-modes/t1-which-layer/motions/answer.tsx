import type { MotionProps } from "../../../../../../../remotion/motions";
import { Box, Choices, colors, progress, Record, Stage, useBeats } from "./lib/kit";
import { items } from "./lib/choices";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Box
        x={110}
        y={190}
        w={900}
        h={110}
        lines={["返品の案内が、空欄になった"]}
        font={38}
        stroke={colors.violet}
      />
      <Record
        x={110}
        y={470}
        w={900}
        title="記録"
        font={38}
        rows={[
          { text: "HTTP 200", color: colors.blue, focus: progress(at(1), 0, 0.4) },
          { text: 'stop_reason: "refusal"', color: colors.violet },
          { text: "5xx の警報: 鳴らない", color: colors.ink },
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
