import type { MotionProps } from "../../../../../../../remotion/motions";
import { ClaudeDesk, colors, Envelope, Learner, TABLE_Y } from "./lib/objects";
import { Appear, flight, progress, Stage, useBeats } from "./lib/shared";
import { DESK_CARD, MixedCard, ROLE_LINES, RoleCard } from "./lib/system";

export default function Mixed({ beats }: MotionProps) {
  const at = useBeats(beats, [1, 5, 1, 2.4]);
  const send = at(1);
  const insert = progress(send, 0.7, 0.75);
  const move = progress(send, 1.7, 1.2);
  const open = progress(send, 3, 0.35);
  const unpack = progress(send, 3.4, 1);
  const envelope = flight({ x: 1080, y: 630 }, { x: DESK_CARD.x, y: 690 }, move, 100);
  const card = flight({ x: DESK_CARD.x, y: 660 }, { x: DESK_CARD.x, y: 696 }, unpack, 100);
  const mark = progress(at(2), 0, 0.4) * (1 - progress(at(3), 0, 0.3));
  const split = progress(at(3), 0, 0.4);
  // 終点はロボットの頭頂より上。画面下120pxは空ける。
  const lift = flight(
    { x: DESK_CARD.x + 30, y: 662 },
    { x: 1040, y: 620 },
    progress(at(3), 0, 0.5),
    0,
  );
  const role =
    at(3) < 0.5
      ? lift
      : flight({ x: 1040, y: 620 }, { x: 1040, y: 190 }, progress(at(3), 0.5, 0.8), 0);
  const black = progress(at(3), 1.3, 0.45);
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner amounts={[progress(at(0), 0.4)]} highlights={[mark * 0.7]} />
        </g>
      </Appear>
      <Appear x={1350} y={TABLE_Y} amount={progress(at(0), 0.2, 0.5)}>
        <ClaudeDesk />
      </Appear>
      <g transform={`translate(${envelope.x} ${envelope.y}) rotate(${envelope.angle})`}>
        <Appear amount={progress(send, 0, 0.4)} opacity={1 - progress(send, 4.5, 0.4)}>
          <Envelope open={1 - progress(send, 1.45, 0.25) + open} peek={insert * (1 - unpack)} />
          {send < 1.7 ? (
            <g
              transform={`translate(0 ${-440 + insert * 410}) scale(${1 - insert * 0.73})`}
              opacity={1 - progress(send, 1.3, 0.3)}
            >
              <MixedCard />
            </g>
          ) : null}
          <Envelope front />
        </Appear>
      </g>
      {send >= 3.4 ? (
        <g transform={`translate(${card.x} ${card.y + split * 42}) scale(${0.27 + unpack * 0.73})`}>
          <MixedCard split={split} highlight={mark} />
        </g>
      ) : null}
      {split > 0 ? (
        <g transform={`translate(${role.x} ${role.y})`}>
          <Appear amount={black}>
            <RoleCard />
          </Appear>
          {ROLE_LINES.map((line, row) => (
            <text
              key={line}
              y={-14 + row * 28}
              textAnchor="middle"
              fontSize={22}
              fontWeight={600}
              fill={colors.ink}
              opacity={1 - black}
            >
              {line}
            </text>
          ))}
        </g>
      ) : null}
    </Stage>
  );
}
