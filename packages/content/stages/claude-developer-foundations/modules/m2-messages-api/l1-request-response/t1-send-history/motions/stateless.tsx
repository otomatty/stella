import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CARD_HEIGHT,
  cardPosition,
  cardWidth,
  ClaudeDesk,
  colors,
  messages,
  TABLE_Y,
  Understanding,
} from "./lib/objects";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Request, Response } from "./lib/transfers";

// 机の左端は210。カードを天板内に収め、左手 (静止時 x≈896) から40px以上離す。
// 封筒の着地点と消えたカードの跡も、この座標を共用する。
const firstCard = cardPosition(450);
const nextCard = cardPosition(680);

export default function Stateless({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = Math.max(0, at(0));
  const trace = progress(at(4), 0.1, 0.4) * (1 - progress(at(4), 1.8, 0.65));
  return (
    <Stage>
      {/* 同じ天板を中央に大きく見せる。カードは左、ロボットは右。 */}
      <Appear x={960} y={TABLE_Y} amount={progress(at(0), 0, 0.4)}>
        <ClaudeDesk
          width={1500}
          robotX={340}
          robotScale={1.25}
          time={time}
          reading={progress(at(0), 2.3) * (1 - progress(at(3)))}
        />
      </Appear>
      <Request
        time={at(0)}
        message={messages[0]}
        from={{ x: -140, y: 650 }}
        to={{ x: firstCard.x, y: TABLE_Y - 80 }}
        table={firstCard}
        disappear={progress(at(1), 2.6, 0.5)}
      />
      <Response time={at(1)} from={{ x: 980, y: 640 }} to={{ x: -250, y: 540 }} />
      <Request
        time={at(2)}
        message={messages[2]}
        from={{ x: -140, y: 650 }}
        to={{ x: nextCard.x, y: TABLE_Y - 80 }}
        table={nextCard}
      />
      <Appear x={1665} y={140} amount={progress(at(3), 0, 0.5)}>
        <Understanding state="question" />
      </Appear>
      <g transform={`translate(${firstCard.x} ${firstCard.y})`} opacity={trace * 0.55}>
        <rect
          x={-cardWidth(messages[0]) / 2}
          y={-CARD_HEIGHT / 2}
          width={cardWidth(messages[0])}
          height={CARD_HEIGHT}
          rx={14}
          fill={colors.gray}
        />
      </g>
    </Stage>
  );
}
