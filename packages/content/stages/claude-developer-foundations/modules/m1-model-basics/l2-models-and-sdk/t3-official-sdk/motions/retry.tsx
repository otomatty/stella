import type { MotionProps } from "../../../../../../../remotion/motions";
import { Attempts } from "./lib/attempts";
import { call } from "./lib/code-layout";
import {
  Arrow,
  CodeLine,
  colors,
  Highlight,
  IllustrationNote,
  Label,
  Lines,
  progress,
  Stage,
  useBeats,
} from "./lib/shared";

export default function Retry({ beats }: MotionProps) {
  const at = useBeats(beats);
  // 「送り直し」の term は除かれる。通常の文は 0:エラー、1:2回、2:待つ、3:1行。
  const oneLine = progress(at(3));
  return (
    <Stage>
      <Label x={80} y={435} color={colors.sdk}>
        公式 SDK
      </Label>
      <CodeLine x={80} y={510}>
        <Highlight amount={oneLine} color={colors.sdk}>
          {call}
        </Highlight>
      </CodeLine>
      <Label x={80} y={575} color={colors.sdk} style={{ opacity: oneLine }}>
        ここは 1 行のまま
      </Label>
      <Lines>
        <Arrow x1={760} y1={525} x2={820} y2={525} color={colors.sdk} />
      </Lines>
      <div style={{ position: "absolute", left: 850, top: 345 }}>
        <Attempts
          firstTime={at(0)}
          retryTime={at(1)}
          bracket={progress(at(1))}
          waits={progress(at(2))}
        />
      </div>
      <IllustrationNote />
    </Stage>
  );
}
