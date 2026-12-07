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
        lines={["手順書が変わらなかった"]}
        font={38}
        stroke={colors.violet}
      />
      <Record
        x={110}
        y={470}
        w={900}
        title="記録"
        font={34}
        rows={[
          { text: "ツール: 編集は使える", color: colors.ink },
          { text: "依頼: 修正案を出せますか", color: colors.blue, focus: progress(at(1), 0, 0.4) },
          { text: "返事: 修正案だけ", color: colors.violet },
        ]}
      />
      <Choices
        items={items}
        answer={2}
        answerAmount={progress(at(0), 0, 0.4)}
        rejects={[progress(at(2), 0, 0.4), progress(at(3), 0, 0.4), 0]}
      />
    </Stage>
  );
}
