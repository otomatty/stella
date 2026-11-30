import { cardWidth, colors, Envelope, type Message, MessageCard, messages } from "./objects";
import { Appear, flight, type Point, progress } from "./shared";

export function Label({
  text,
  width = 150,
  color = colors.accent,
}: {
  text: string;
  width?: number;
  color?: string;
}) {
  return (
    <g>
      <rect x={-width / 2} y={-20} width={width} height={40} rx={10} fill="white" />
      <text y={8} textAnchor="middle" fontSize={24} fontWeight={600} fill={color}>
        {text}
      </text>
    </g>
  );
}

export function NumberedCard({ message, number }: { message: Message; number: number }) {
  return (
    <g>
      <MessageCard message={message} />
      <circle cx={-cardWidth(message) / 2 - 20} r={14} fill={colors.accent} />
      <text x={-cardWidth(message) / 2 - 20} y={6} textAnchor="middle" fontSize={18} fill="white">
        {number}
      </text>
    </g>
  );
}

/** 同じ封筒に、実際に入った枚数だけ縞と厚みを足す。 */
export function HistoryEnvelope({
  amounts,
  open = 1,
}: {
  amounts: readonly number[];
  open?: number;
}) {
  return (
    <g>
      {amounts.slice(1).map((amount, i) => (
        <g
          key={messages[i + 1].id}
          opacity={amount}
          transform={`translate(${(i + 1) * 4} ${(i + 1) * 4})`}
        >
          <Envelope peek={0} front />
        </g>
      ))}
      <Envelope open={open} peek={0} />
      {amounts
        .map((amount, i) => (
          <rect
            key={messages[i].id}
            x={-99}
            y={-62 - i * 9}
            width={198}
            height={95}
            rx={9}
            fill={colors[messages[i].role]}
            opacity={amount}
          />
        ))
        .reverse()}
      <Envelope front />
    </g>
  );
}

export function FlyingCard({
  message,
  from,
  to,
  time,
  duration = 1.1,
  height = 90,
  number,
  scale = 1,
}: {
  message: Message;
  from: Point;
  to: Point;
  time: number;
  duration?: number;
  height?: number;
  number?: number;
  scale?: number;
}) {
  const p = progress(time, 0, duration);
  const position = flight(from, to, p, height);
  return (
    <g
      transform={`translate(${position.x} ${position.y}) rotate(${position.angle}) scale(${scale})`}
    >
      <Appear amount={progress(time, 0, 0.2)} opacity={1 - progress(time, duration - 0.2, 0.2)}>
        {number === undefined ? (
          <MessageCard message={message} />
        ) : (
          <NumberedCard message={message} number={number} />
        )}
      </Appear>
    </g>
  );
}
