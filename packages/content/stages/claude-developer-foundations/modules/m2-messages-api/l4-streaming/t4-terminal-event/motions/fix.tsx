// 文と動きの対応 (左にコード、右に図)
// 0 「まず、止まった理由を入れる reason を、空にしておきます。」1 行目を明るくし、右上に空の reason の枠が出る。
// 1 「message_delta が届いたら、理由を控えます。」3・4 行目を明るくし、message_delta の札から reason へ値が入る。
// 2 「message_stop が届いたら、控えた理由で表示を決めます。」5〜7 行目を明るくし、message_stop の札を囲み、reason から表示の札へ矢印。
// 3 「注文 R17 は、end_turn なので「完了」と出ます。」1 件目の行が出る。
// 4 「注文 R24 は、max_tokens なので「上限で中断」と出ます。」2 件目の行が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  Chip,
  colors,
  EventCard,
  MONO,
  progress,
  Stage,
  useBeats,
  useTime,
} from "./lib/kit";

const CODE = [
  "let reason = null;",
  "for await (const event of stream) {",
  '  if (event.type === "message_delta") {',
  "    reason = event.delta.stop_reason;",
  '  } else if (event.type === "message_stop") {',
  "    showStatus(statusOf(reason));",
  "  }",
  "}",
];

function Row({
  y,
  order,
  reason,
  text,
  color,
  amount,
}: {
  y: number;
  order: string;
  reason: string;
  text: string;
  color: string;
  amount: number;
}) {
  return (
    <Appear x={1090} y={y} amount={amount}>
      <rect width={780} height={84} rx={16} fill={colors.gray} />
      <text x={30} y={54} fontSize={30} fontWeight={700} fontFamily={MONO} fill={colors.ink}>
        {order}
      </text>
      <text x={130} y={54} fontSize={30} fontWeight={700} fontFamily={MONO} fill={colors.assistant}>
        {reason}
      </text>
      <text x={470} y={54} fontSize={30} fontWeight={600} fill={colors.ink}>
        →
      </text>
      <rect x={520} y={14} width={230} height={56} rx={14} fill={color} />
      <text x={635} y={53} textAnchor="middle" fontSize={32} fontWeight={700} fill="white">
        {text}
      </text>
    </Appear>
  );
}

export default function Fix({ beats }: MotionProps) {
  const at = useBeats(beats, [4.2, 4.4, 5.2, 4.6, 5.0]);
  const time = useTime();
  const filled = progress(at(1), 0.8, 0.4);
  return (
    <Stage>
      <CodePane
        lines={CODE}
        x={24}
        y={290}
        width={1010}
        fontSize={29}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [2, 3] },
          { at: beats[2].start, lines: [4, 5, 6] },
          { at: beats[3].start, lines: [0, 1, 2, 3, 4, 5, 6, 7] },
        ]}
      />
      <Appear x={1090} y={150} amount={progress(at(0), 0.4, 0.4)}>
        <rect
          width={780}
          height={100}
          rx={18}
          fill="white"
          stroke={colors.assistant}
          strokeWidth={5}
        />
        <text x={30} y={66} fontSize={38} fontWeight={700} fontFamily={MONO} fill={colors.ink}>
          reason
        </text>
        <text
          x={750}
          y={66}
          textAnchor="end"
          fontSize={38}
          fontWeight={700}
          fontFamily={MONO}
          fill={colors.assistant}
        >
          {filled > 0.5 ? "max_tokens" : "null"}
        </text>
      </Appear>
      <EventCard
        x={1090}
        y={310}
        w={780}
        label="message_delta"
        amount={progress(at(1), 0.1, 0.4)}
        frame={progress(at(1), 0.4, 0.3) * (1 - progress(at(2), 0, 0.2))}
      />
      <EventCard
        x={1090}
        y={430}
        w={780}
        label="message_stop"
        amount={progress(at(2), 0, 0.4)}
        frame={progress(at(2), 0.4, 0.3)}
      />
      <Arrow
        from={{ x: 1480, y: 262 }}
        to={{ x: 1480, y: 300 }}
        color={colors.assistant}
        draw={progress(at(1), 0.6, 0.3)}
        width={5}
      />
      <Chip
        x={1480}
        y={590}
        text="reason で表示を決める"
        color={colors.accent}
        font={32}
        amount={progress(at(2), 0.8, 0.4)}
      />
      <Row
        y={680}
        order="R17"
        reason="end_turn"
        text="完了"
        color={colors.ok}
        amount={progress(at(3), 0, 0.4)}
      />
      <Row
        y={790}
        order="R24"
        reason="max_tokens"
        text="上限で中断"
        color={colors.error}
        amount={progress(at(4), 0, 0.4)}
      />
    </Stage>
  );
}
