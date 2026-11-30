import type { MotionProps } from "../../../../../../../remotion/motions";
import { FlyingCard, Label } from "./lib/history";
import {
  ClaudeDesk,
  colors,
  Envelope,
  Learner,
  MessageCard,
  messages,
  PHONE_REPLY,
  TABLE_Y,
} from "./lib/objects";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

// 利用者の絵の右端841.4より右、天板の上端780より上に置く。
const historyPosition = (index: number) => ({ x: 960, y: 724 - index * 54 });

export default function AppKeeps({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 2, 2.8, 3.1, 2.2]);
  const reply = progress(at(1), 1.3, 0.4);
  const send = progress(at(3), 1.4, 0.4);
  const address = messages[4].lines.join("");
  const draft =
    send > 0 ? "" : address.slice(0, Math.floor(address.length * progress(at(3), 0.1, 1)));
  const amounts = [
    progress(at(0)),
    progress(at(0), 0.2),
    progress(at(0), 0.4),
    progress(at(2), 1, 0.3),
    progress(at(3), 2.5, 0.3),
  ];
  return (
    <Stage>
      <Learner amounts={[1, 1, 1, reply, send]} draft={draft} />
      <g transform={`translate(1350 ${TABLE_Y})`}>
        <ClaudeDesk />
      </g>
      <Appear
        x={960}
        y={556 - 54 * progress(at(2), 0, 0.5) - 54 * progress(at(3), 1.5, 0.5)}
        amount={progress(at(0), 0.5)}
      >
        <Label text="会話の履歴" width={190} />
      </Appear>
      {messages.map((message, i) => {
        const position = historyPosition(i);
        return (
          <Appear key={message.id} x={position.x} y={position.y} amount={amounts[i]}>
            <g transform="scale(0.524)">
              <MessageCard message={message} width={420} />
            </g>
          </Appear>
        );
      })}
      <FlyingCard
        message={messages[3]}
        from={{ x: 1220, y: 648 }}
        to={PHONE_REPLY}
        time={at(1)}
        duration={1.5}
        height={210}
      />
      <FlyingCard
        message={messages[3]}
        from={PHONE_REPLY}
        to={historyPosition(3)}
        time={at(2)}
        scale={0.524}
        height={70}
      />
      <Appear
        x={1150}
        y={562}
        amount={progress(at(2), 1.1, 0.25)}
        opacity={1 - progress(at(2), 2.3, 0.35)}
      >
        <Label text="assistant" width={130} color="#8330C7" />
      </Appear>
      <FlyingCard
        message={messages[4]}
        from={PHONE_REPLY}
        to={historyPosition(4)}
        time={at(3) - 1.5}
        scale={0.524}
        height={70}
      />
      {/* 全体は x=698..1222、y=60..340 内。履歴の札の上端428まで88px以上空く。 */}
      {[1, 3, 5].map((count, i) => {
        const delay = i * 0.65;
        const stackTop = -54 - (count - 1) * 24;
        return (
          <Appear key={count} x={770 + i * 190} y={250} amount={progress(at(4), delay, 0.1)}>
            <g transform="scale(0.6)">
              <Envelope open={1} peek={0} />
              <Envelope front />
            </g>
            {messages.slice(0, count).map((message, index) => (
              <Appear
                key={message.id}
                y={-43 - index * 24}
                amount={progress(at(4), delay + 0.1 + index * 0.1, 0.1)}
              >
                <rect x={-60} y={-11} width={120} height={22} rx={6} fill={colors[message.role]} />
              </Appear>
            ))}
            <Appear amount={progress(at(4), delay + count * 0.1, 0.1)}>
              <text
                y={stackTop - 12}
                textAnchor="middle"
                fontSize={22}
                fontWeight={600}
                fill={colors.ink}
              >
                {count} つ
              </text>
            </Appear>
            <text y={80} textAnchor="middle" fontSize={24} fontWeight={600} fill={colors.ink}>
              {i + 1} 回目
            </text>
          </Appear>
        );
      })}
    </Stage>
  );
}
