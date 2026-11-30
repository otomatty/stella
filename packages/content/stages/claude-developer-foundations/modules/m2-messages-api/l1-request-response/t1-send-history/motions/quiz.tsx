import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, CodeText, CodeWindow, MessageLine, rowY } from "./lib/code";
import { messages } from "./lib/objects";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [0.8, 2, 1.9]);
  return (
    <Stage>
      <Appear x={650} y={570} amount={progress(at(0))}>
        <g transform="translate(-650 -570)">
          <CodeWindow title="3 回目のリクエスト">
            <CodeText y={rowY(0)}>{"const messages = ["}</CodeText>
            {[messages[0], messages[2], messages[4]].map((message, i) => (
              <MessageLine
                key={message.id}
                message={message}
                y={rowY(i + 1)}
                amount={progress(at(1), i * 0.7, 0.4)}
              />
            ))}
            <CodeText y={rowY(4)}>{"];"}</CodeText>
          </CodeWindow>
        </g>
      </Appear>
      <Choices amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.65, 0.4))} />
    </Stage>
  );
}
