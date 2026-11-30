import { useCurrentFrame, useVideoConfig } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { ClaudeDesk, colors, Envelope, MessageCard, messages, TABLE_Y } from "./lib/objects";
import { Appear, flight, progress, Stage, useBeats } from "./lib/shared";
import {
  FOLDER,
  DESK_CARD,
  FolderBack,
  FolderPockets,
  MESSAGES_SLOT,
  question,
  QUESTION_LINES,
  RoleCard,
  SYSTEM_SLOT,
} from "./lib/system";

export default function SystemField({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const at = useBeats(beats, [3, 1, 2, 2, 6.4]);
  const close = progress(at(4), 0, 0.8);
  const packet = flight(
    { x: FOLDER.cx, y: FOLDER.cy },
    { x: 1160, y: 660 },
    progress(at(4), 0.9, 1.2),
    90,
  );
  const role = flight({ x: SYSTEM_SLOT.x, y: 90 }, SYSTEM_SLOT, progress(at(2), 0, 1.3), 0);
  const user = flight({ x: MESSAGES_SLOT.x, y: 490 }, MESSAGES_SLOT, progress(at(3), 0, 1.1), 0);
  const attach = progress(at(4), 2.4, 1.2);
  // ロボットと同じ座標系。静止時の名札は x=1400..1600、y=646..694。
  // ピンクの点の下端 y≈628 から18px空け、画像と一緒に傾き・上下動を加える。
  const badge = flight({ x: -340, y: -150 }, { x: 0, y: -110 }, attach, 130);
  const shrink = progress(at(4), 3, 0.6);
  const reply = flight({ x: 1390, y: 520 }, { x: 620, y: 500 }, progress(at(4), 4.4, 1.5), 110);
  return (
    <Stage>
      <Appear x={1350} y={TABLE_Y} amount={progress(at(0), 0, 0.5)}>
        <ClaudeDesk
          time={time}
          robotChildren={
            <Appear x={badge.x} y={badge.y} amount={progress(at(4), 2.4, 0.25)}>
              <RoleCard badge={shrink} />
            </Appear>
          }
        />
      </Appear>
      <g
        transform={`translate(${FOLDER.cx} ${FOLDER.cy}) scale(${1 - close * 0.75}) translate(${-FOLDER.cx} ${-FOLDER.cy})`}
      >
        <Appear
          x={FOLDER.cx}
          y={FOLDER.cy}
          amount={progress(at(0), 0, 0.5)}
          opacity={1 - progress(at(4), 0.55, 0.25)}
        >
          <g transform={`translate(${-FOLDER.cx} ${-FOLDER.cy})`}>
            <FolderBack />
            <Appear x={role.x} y={role.y} amount={progress(at(2), 0, 0.35)}>
              <RoleCard contentY={-24} />
            </Appear>
            <Appear x={user.x} y={user.y} amount={progress(at(3), 0, 0.35)}>
              <MessageCard message={question} width={620} contentY={-24} />
            </Appear>
            <FolderPockets
              messagesMark={progress(at(0), 0.6, 0.25) * (1 - progress(at(0), 1.4, 0.25))}
              systemMark={progress(at(0), 1.7, 0.25) * (1 - progress(at(0), 2.7, 0.25))}
            />
            <Appear x={1010} y={392} amount={progress(at(1), 0, 0.4)}>
              <rect x={-72} y={-23} width={144} height={46} rx={10} fill="white" />
              <text y={9} textAnchor="middle" fontSize={24} fill={colors.ink}>
                役割・前提
              </text>
            </Appear>
          </g>
        </Appear>
      </g>
      <g transform={`translate(${packet.x} ${packet.y}) rotate(${packet.angle})`}>
        <Appear amount={progress(at(4), 0.55, 0.25)} opacity={1 - progress(at(4), 3.6, 0.4)}>
          <Envelope open={progress(at(4), 2.1, 0.3)} peek={1 - attach} />
          <rect
            x={-99}
            y={-70}
            width={198}
            height={12}
            rx={4}
            fill={colors.ink}
            opacity={1 - attach}
          />
          <Envelope front />
        </Appear>
      </g>
      <Appear x={DESK_CARD.x} y={738} amount={progress(at(4), 2.6, 0.6)}>
        <MessageCard
          message={{ ...question, lines: QUESTION_LINES }}
          width={DESK_CARD.width}
          fontSize={22}
        />
      </Appear>
      <Appear x={reply.x} y={reply.y} amount={progress(at(4), 4, 0.4)}>
        <MessageCard message={messages[1]} />
      </Appear>
    </Stage>
  );
}
