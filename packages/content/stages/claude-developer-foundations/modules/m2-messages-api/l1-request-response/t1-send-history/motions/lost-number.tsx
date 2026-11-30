import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  cardPosition,
  ClaudeDesk,
  Envelope,
  Learner,
  MessageCard,
  messages,
  PHONE_REPLY,
  TABLE_Y,
} from "./lib/objects";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Request, Response } from "./lib/transfers";

export default function LostNumber({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = Math.max(0, at(0));
  const sendNumber = progress(at(3), 1.3, 0.6);
  const numberText = messages[2].lines[0];
  const draft =
    sendNumber > 0
      ? ""
      : numberText.slice(0, Math.floor(numberText.length * progress(at(3), 0.1, 0.85)));
  return (
    <Stage>
      <g opacity={progress(at(0), 0, 0.5)}>
        <Learner
          amounts={[progress(at(0), 0.4), progress(at(2), 2.15, 0.4), sendNumber]}
          draft={draft}
          highlight={progress(at(4), 0, 0.4)}
        />
      </g>
      <Appear x={1350} y={TABLE_Y} amount={progress(at(0), 0.2, 0.5)}>
        <ClaudeDesk time={time} reading={progress(at(1), 3.6) * (1 - progress(at(2), 0.5))} />
      </Appear>
      <Request
        time={at(1)}
        message={messages[0]}
        from={{ x: 850, y: 640 }}
        to={{ x: 1100, y: TABLE_Y - 80 }}
        table={cardPosition(1100)}
        load
        disappear={progress(at(2), 2.6, 0.5)}
      />
      <Response time={at(2)} from={{ x: 1220, y: 648 }} to={PHONE_REPLY} />
      {/* 新しい発言は封筒の上に置き、まだ飛ばさない。 */}
      <Appear x={960} y={650} amount={progress(at(4), 0.3)}>
        <Envelope open={1} />
        <Envelope front />
      </Appear>
      <Appear x={960} y={460} amount={progress(at(4), 0.6)}>
        <MessageCard message={messages[2]} />
      </Appear>
    </Stage>
  );
}
