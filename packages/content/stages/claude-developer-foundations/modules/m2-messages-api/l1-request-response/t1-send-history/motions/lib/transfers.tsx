import { Envelope, type Message, MessageCard, messages } from "./objects";
import { Appear, flight, type Point, progress } from "./shared";

/** 封入 → 飛行 → 開封 → 天板へ。消えるときだけカードが少し沈む。 */
export function Request({
  time,
  message,
  from,
  to,
  table,
  load = false,
  disappear = 0,
}: {
  time: number;
  message: Message;
  from: Point;
  to: Point;
  table: Point;
  load?: boolean;
  disappear?: number;
}) {
  const delay = load ? 1.25 : 0;
  const moving = progress(time, delay, 1.4);
  const position = flight(from, to, moving, 140);
  const unpack = progress(time, delay + 1.85, 0.8);
  const opening = load
    ? 1 - progress(time, 0.85, 0.35) + progress(time, delay + 1.45, 0.35)
    : progress(time, delay + 1.45, 0.35);
  const envelopeOpacity = 1 - progress(time, delay + 2.75, 0.4);
  const insert = progress(time, 0.3, 0.65);
  const unpacked = flight({ x: to.x, y: to.y - 30 }, table, unpack, 115);
  return (
    <g>
      <g transform={`translate(${position.x} ${position.y}) rotate(${position.angle})`}>
        <Appear amount={progress(time, 0, 0.4)} opacity={envelopeOpacity}>
          <Envelope open={opening} role={message.role} peek={(load ? insert : 1) * (1 - unpack)} />
          {load && time < delay ? (
            <g
              transform={`translate(0 ${-180 * (1 - insert) - 30}) scale(${0.8 - insert * 0.34})`}
              opacity={1 - progress(time, 0.85, 0.3)}
            >
              <MessageCard message={message} />
            </g>
          ) : null}
          <Envelope front />
        </Appear>
      </g>
      {time >= delay + 1.85 ? (
        <g
          transform={`translate(${unpacked.x} ${unpacked.y + disappear * 24}) scale(${0.46 + unpack * 0.54})`}
          opacity={1 - disappear}
        >
          <MessageCard message={message} />
        </g>
      ) : null}
    </g>
  );
}

/** 天板左のカードを読んだ返答を、利用者の方へ弧を描いて返す。 */
export function Response({ time, from, to }: { time: number; from: Point; to: Point }) {
  const position = flight(from, to, progress(time, 0.65, 1.5), 180);
  return (
    <g transform={`translate(${position.x} ${position.y}) rotate(${position.angle})`}>
      <Appear amount={progress(time, 0, 0.4)} opacity={1 - progress(time, 2.15, 0.35)}>
        <MessageCard message={messages[1]} />
      </Appear>
    </g>
  );
}
