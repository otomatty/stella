import type { MotionProps } from "../../../../../../../remotion/motions";
import { Box, Choices, colors, progress, Record, Stage, useBeats } from "./lib/kit";
import { items } from "./lib/choices";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Box
        x={110}
        y={200}
        w={900}
        h={120}
        lines={["照会は成功するが、案内が空になる回がある"]}
        font={32}
        stroke={colors.violet}
        amount={progress(at(0), 0, 0.5)}
      />
      <Record
        x={110}
        y={380}
        w={900}
        title="記録"
        font={32}
        amount={progress(at(1), 0, 0.5)}
        rows={[
          { text: "tool_use lookup_stock", color: colors.violet },
          { text: 'tool_result + text "照会結果です"', color: colors.blue },
          { text: "end_turn, content: []", color: colors.ink },
        ]}
      />
      <Choices
        items={items}
        answer={2}
        amounts={[0, 1, 2, 3].map((i) => progress(at(2), i * 0.45, 0.4))}
      />
    </Stage>
  );
}
