import type { MotionProps } from "../../../../../../../remotion/motions";
import { FlyingCard, HistoryEnvelope, Label, NumberedCard } from "./lib/history";
import { ClaudeDesk, Learner, messages, PHONE_SCREEN, TABLE_Y, Understanding } from "./lib/objects";
import { Appear, flight, progress, Stage, useBeats } from "./lib/shared";

export default function SendAll({ beats }: MotionProps) {
  const at = useBeats(beats, [2.8, 3.8, 3.8]);
  const pulse = (delay: number) =>
    progress(at(0), delay, 0.2) * (1 - progress(at(0), delay + 0.55, 0.25));
  const packed = messages.slice(0, 3).map((_, i) => progress(at(1), 0.9 + i * 1.1, 0.2));
  const move = progress(at(2), 0, 1);
  const envelope = flight({ x: 960, y: 650 }, { x: 1040, y: 690 }, move, 90);
  // 最初の吹き出しを見せる38pxのスクロール。封入も最初の質問から行う。
  const offset = 38 * progress(at(0), 1.4, 0.4) * (1 - progress(at(1), 1.1, 0.4));
  const read = progress(at(2), 3.1, 0.5);
  return (
    <Stage>
      <Learner
        amounts={[1, 1, 1]}
        highlights={[pulse(1.6), pulse(0.8), pulse(0)]}
        offset={offset}
      />
      <g transform={`translate(1350 ${TABLE_Y})`}>
        <ClaudeDesk reading={read} />
      </g>
      <Appear
        x={envelope.x}
        y={envelope.y}
        amount={progress(at(0), 1.9)}
        opacity={1 - progress(at(2), 3.1, 0.3)}
      >
        <HistoryEnvelope
          amounts={packed.map((amount, i) => amount * (1 - progress(at(2), 1.1 + i * 0.6, 0.6)))}
          open={1 - progress(at(1), 3.3, 0.3) + progress(at(2), 1, 0.3)}
        />
      </Appear>
      {messages.slice(0, 3).map((message, i) => {
        const unpack = progress(at(2), 1.1 + i * 0.6, 0.65);
        // 315px幅なら天板左端850とロボットの左腕1212の間に収まる。
        const target = { x: 1040, y: TABLE_Y - 31.5 - i * 63 };
        const position = flight({ x: 1040, y: 620 }, target, unpack, 75);
        return (
          <g key={message.id}>
            <FlyingCard
              message={message}
              number={i + 1}
              time={at(1) - i * 1.1}
              from={{
                x: PHONE_SCREEN.x + PHONE_SCREEN.width / 2,
                y: PHONE_SCREEN.y + [76, 100, 166][i],
              }}
              to={{ x: 960, y: 620 }}
              scale={0.75}
              height={70}
            />
            <Appear x={position.x} y={position.y} amount={progress(at(2), 1.1 + i * 0.6, 0.3)}>
              <g transform="scale(0.75)">
                <NumberedCard message={message} number={i + 1} />
              </g>
            </Appear>
          </g>
        );
      })}
      <Appear x={1780} y={300} amount={read}>
        <Understanding state="yes" />
      </Appear>
      <Appear x={1210} y={622.5} amount={read}>
        <Label text="注文番号" width={110} />
      </Appear>
    </Stage>
  );
}
