import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, ReasonRecord } from "./lib/choices";
import { cutPill, PhoneScreen, STATUS_AT, StatusPill } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  const reason = progress(at(1), 0, 0.4);
  return (
    <Stage>
      <PhoneScreen cut={reason}>
        <StatusPill
          {...cutPill}
          x={STATUS_AT.x + 8}
          y={STATUS_AT.y}
          amount={progress(at(0), 0.1, 0.4)}
        />
      </PhoneScreen>
      <ReasonRecord amount={1} focus={reason} />
      <Choices
        answer={progress(at(0), 0, 0.4)}
        rejectA={progress(at(2), 0, 0.4)}
        rejectC={progress(at(3), 0, 0.4)}
      />
    </Stage>
  );
}
