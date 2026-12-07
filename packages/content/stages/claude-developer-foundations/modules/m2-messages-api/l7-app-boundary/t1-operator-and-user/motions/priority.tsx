// 文と動きの対応 (左にコード、右に図。札は前の場面と同じ位置)
// 0 「2 つが食い違うと、system の指示が優先されます。」2・4 行目を明るくし、紫の太い矢印と青の細い矢印を応答へ引く。紫の札にピンクの枠。
// 1 「そのため、Claude は届く日を推測しません。」2 行目を明るくする。
// 2 「窓口を案内する応答になります。」応答の札が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { PANE, request } from "./lib/code-lines";
import { Card, colors } from "./lib/parts";
import { Arrows, RESP, SystemCard, UserCard } from "./lib/request-cards";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Priority({ beats }: MotionProps) {
  const at = useBeats(beats);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={request}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1, 3, 4] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [1, 3, 4] },
        ]}
      />
      <SystemCard label="運用者の指示" frame={progress(at(0), 0.4, 0.3)} />
      <UserCard label="利用者の言葉" opacity={1 - 0.45 * progress(at(0), 0.4, 0.3)} />
      <Arrows draw={progress(at(0), 0.2, 0.5)} drawUser={0.5 * progress(at(0), 0.2, 0.5)} />
      <Card
        {...RESP}
        w={420}
        font={28}
        color={colors.ink}
        label="Claude の応答"
        lines={["窓口をご案内します"]}
        amount={progress(at(2), 0, 0.4)}
      />
    </Stage>
  );
}
