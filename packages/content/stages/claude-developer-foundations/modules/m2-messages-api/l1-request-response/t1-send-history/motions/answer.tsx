import type { MotionProps } from "../../../../../../../remotion/motions";
import { RED } from "../../../../../../../remotion/lib/kit";
import { Choices, CODE, CodeText, CodeWindow, MessageLine, rowY } from "./lib/code";
import { Label } from "./lib/history";
import { messages } from "./lib/objects";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [0.8, 0.6, 2.3, 0.8, 0.8]);
  const firstSpace = progress(at(2), 0, 0.65);
  const secondSpace = progress(at(2), 1.1, 0.65);
  const missing = progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.35));
  const last = progress(at(3));
  return (
    <Stage>
      <CodeWindow title="3 回目のリクエスト">
        <CodeText y={rowY(0)}>{"const messages = ["}</CodeText>
        <MessageLine message={messages[0]} y={rowY(1)} />
        <MessageLine message={messages[2]} y={rowY(2) + CODE.line * firstSpace} />
        <MessageLine message={messages[4]} y={rowY(3) + CODE.line * (firstSpace + secondSpace)} />
        <CodeText y={rowY(4) + CODE.line * (firstSpace + secondSpace)}>{"];"}</CodeText>
        <MessageLine
          message={messages[1]}
          y={rowY(2)}
          amount={progress(at(2), 0.55, 0.4)}
          inserted
        />
        <MessageLine
          message={messages[3]}
          y={rowY(4)}
          amount={progress(at(2), 1.65, 0.4)}
          inserted
        />
        {[2, 3].map((row) => (
          <Appear key={row} x={220} y={rowY(row) - 41} amount={missing}>
            <rect x={0} y={-2} width={180} height={3} rx={1.5} fill={RED} />
            <text x={-36} y={9} fontSize={30} fill={RED}>
              ×
            </text>
          </Appear>
        ))}
        <Appear x={1030} y={rowY(5) + 38} amount={last}>
          <Label text="新しい発言" width={180} />
        </Appear>
      </CodeWindow>
      <Choices answer={progress(at(0))} rejectA={last} correctC={progress(at(4))} />
    </Stage>
  );
}
