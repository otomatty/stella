import type { MotionProps } from "../../../../../../../remotion/motions";
import { CodeText, CodeWindow, MessageLine, rowY } from "./lib/code";
import { FlyingCard, Label, NumberedCard } from "./lib/history";
import { cardWidth, colors, messages } from "./lib/objects";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function RoleContent({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 0.8, 0.8, 0.8, 0.8]);
  // term「role」は beats に入らない。0=配列、1=user、2=assistant、3=content、4=最後。
  const last = progress(at(4));
  const user = progress(at(1)) * (1 - progress(at(2)));
  const assistant = progress(at(2)) * (1 - progress(at(3)));
  const content = progress(at(3)) * (1 - last);
  return (
    <Stage>
      <Appear x={650} y={570} amount={progress(at(0), 0, 0.35)}>
        <g transform="translate(-650 -570)">
          <CodeWindow>
            <CodeText y={rowY(0)} opacity={1 - last * 0.55}>
              {"const messages = ["}
            </CodeText>
            <CodeText y={rowY(4)} opacity={1 - last * 0.55}>
              {"];"}
            </CodeText>
            {messages.slice(0, 3).map((message, i) => (
              <MessageLine
                key={message.id}
                message={message}
                y={rowY(i + 1)}
                amount={progress(at(0), 0.9 + i * 1.05, 0.3)}
                roleMark={message.role === "user" ? user : assistant}
                contentMark={content}
                opacity={i === 2 ? 1 : 1 - last * 0.55}
              />
            ))}
            <Appear x={1030} y={rowY(3) + 38} amount={last}>
              <Label text="新しい発言" width={180} />
            </Appear>
          </CodeWindow>
        </g>
      </Appear>
      {messages.slice(0, 3).map((message, i) => {
        const y = 430 + i * 156;
        const emphasis = message.role === "user" ? user : assistant;
        return (
          <g key={message.id}>
            <g transform={`translate(1550 ${y})`}>
              <NumberedCard message={message} number={i + 1} />
              <rect
                x={-cardWidth(message) / 2 - 6}
                y={-48}
                width={cardWidth(message) + 12}
                height={96}
                rx={18}
                fill="none"
                stroke={colors.accent}
                strokeWidth={3}
                opacity={emphasis}
              />
            </g>
            <FlyingCard
              message={message}
              number={i + 1}
              time={at(0) - i * 1.05}
              from={{ x: 1550, y }}
              to={{ x: 700, y: rowY(i + 1) - 10 }}
            />
          </g>
        );
      })}
    </Stage>
  );
}
