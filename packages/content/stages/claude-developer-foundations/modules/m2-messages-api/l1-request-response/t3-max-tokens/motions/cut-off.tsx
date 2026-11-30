import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  ClaudeDesk,
  colors,
  Envelope,
  Learner,
  MessageCard,
  messages,
  PHONE_SCREEN,
  TABLE_Y,
} from "./lib/objects";
import { Appear, flight, progress, Stage, useBeats } from "./lib/shared";
import { CUT_TEXT, LimitLine, PaperTape } from "./lib/tape";

// 天板のカード x=870..1170。左手の左端 x≈1209 まで39px。
const CARD = { x: 1020, y: 738 };
const PHONE_REPLY = { x: PHONE_SCREEN.x + PHONE_SCREEN.width / 2, y: PHONE_SCREEN.y + 150 };

export default function CutOff({ beats }: MotionProps) {
  const at = useBeats(beats, [5.2, 5.6, 0.6]);
  const send = at(0) - 0.65;
  const insert = progress(send, 0.3, 0.65);
  const move = progress(send, 1.25, 1.4);
  const unpack = progress(send, 3.1, 0.8);
  const settle = progress(send, 3.9, 0.4);
  const packet = flight({ x: 850, y: 640 }, { x: 1020, y: 700 }, move, 140);
  const card = flight({ x: 1020, y: 670 }, CARD, unpack, 115);
  const morph = progress(at(1), 2.5, 0.5);
  const returning = progress(at(1), 3.2, 1.5);
  const reply = flight({ x: 1040, y: 600 }, PHONE_REPLY, returning, 150);
  const received = progress(at(1), 4.7, 0.4);
  const mark = progress(at(2), 0, 0.4);
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner amounts={[progress(at(0), 0.3, 0.4), received]} highlight={mark} />
        </g>
      </Appear>
      <Appear x={1350} y={TABLE_Y} amount={progress(at(0), 0.2, 0.5)}>
        <ClaudeDesk />
      </Appear>
      <g transform={`translate(${packet.x} ${packet.y + 14 * settle}) rotate(${packet.angle})`}>
        <Appear amount={progress(send, 0, 0.4)}>
          <g>
            <Envelope
              open={(1 - progress(send, 0.85, 0.35) + progress(send, 2.7, 0.35)) * (1 - settle)}
              peek={insert * (1 - unpack)}
            />
            {send < 1.25 ? (
              <Appear
                y={-180 * (1 - insert) - 30}
                amount={progress(send, 0, 0.3)}
                opacity={1 - progress(send, 0.85, 0.3)}
              >
                <g transform={`scale(${0.8 - insert * 0.34})`}>
                  <MessageCard message={messages[0]} />
                </g>
              </Appear>
            ) : null}
            <Envelope front />
          </g>
          {/* 封筒の札を残す。展開後はカードの上、テープの下の空きに置く。 */}
          <g transform={`translate(0 ${-10 - unpack * 38})`}>
            <rect x={-112} y={-20} width={224} height={40} rx={10} fill="white" />
            <text y={7} textAnchor="middle" fontSize={23} fill={colors.ink}>
              max_tokens: 30
            </text>
            <Appear amount={mark}>
              <rect
                x={-116}
                y={-24}
                width={232}
                height={48}
                rx={12}
                fill="none"
                stroke={colors.accent}
                strokeWidth={4}
              />
            </Appear>
          </g>
        </Appear>
      </g>
      {send >= 3.1 ? (
        <g transform={`translate(${card.x} ${card.y}) scale(${0.46 + unpack * 0.54})`}>
          <MessageCard message={messages[0]} width={300} fontSize={22} />
        </g>
      ) : null}
      {/* x=900..1180 / y=568..632。ロボットの顔・手より左。 */}
      <Appear x={1040} y={600} amount={progress(at(1), 0, 0.4)} opacity={1 - morph}>
        <g transform="translate(-140 -32)">
          <PaperTape
            text={CUT_TEXT}
            width={280}
            font={22}
            written={progress(at(1), 0.4, 1.7)}
            scroll
          />
        </g>
        <g transform="translate(140 -40) scale(0.7)">
          <LimitLine height={110} />
        </g>
      </Appear>
      <g transform={`translate(${reply.x} ${reply.y}) rotate(${reply.angle})`}>
        <Appear amount={morph} opacity={1 - received}>
          <g transform={`scale(${1 - returning * 0.44})`}>
            <MessageCard message={messages[1]} width={280} fontSize={11} />
          </g>
        </Appear>
      </g>
    </Stage>
  );
}
