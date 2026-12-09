import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, GREEN, LINE, PINK, RED, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "let current: unknown = outer;",
  "while (current instanceof Error &&",
  "    current.cause !== undefined) {",
  "  current = current.cause;",
  "}",
  "console.log(current);",
];

const cards = [
  { y: 250, text: "予約できません", sub: "Error", color: BLUE },
  { y: 450, text: "設備を確認できません", sub: "Error", color: VIOLET },
  { y: 650, text: "設備記録が空です", sub: "文字", color: "#5C5C66" },
];

export default function WalkChain({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (index: number) => fadeAt(time, beats[index].start, 0.4);
  const at = [enter(0) * (1 - enter(2)), enter(2) * (1 - enter(3)), enter(3)];
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={48}
        y={260}
        width={976}
        time={time}
        lines={lines}
        fontSize={28}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1, 2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [1] },
          { at: beats[5].start, lines: [5] },
        ]}
      />
      {cards.map((card, i) => (
        <g key={card.text}>
          <rect
            x={1290}
            y={card.y}
            width={520}
            height={120}
            rx={18}
            fill="#fff"
            stroke={i === 2 && enter(5) > 0 ? GREEN : card.color}
            strokeWidth={5}
          />
          <Text x={1550} y={card.y + 58} size={38}>
            {card.text}
          </Text>
          <Text x={1550} y={card.y + 100} size={28} fill={card.color}>
            {card.sub}
          </Text>
          <g opacity={at[i]}>
            <rect x={1090} y={card.y + 25} width={150} height={70} rx={35} fill={PINK} />
            <Text x={1165} y={card.y + 74} size={32} fill="#fff">
              current
            </Text>
            <path
              d={`M1242 ${card.y + 60}h38m-14-14 14 14-14 14`}
              fill="none"
              stroke={PINK}
              strokeWidth={6}
            />
          </g>
        </g>
      ))}
      <path
        d="M1550 370v70m-15-20 15 20 15-20M1550 570v70m-15-20 15 20 15-20"
        fill="none"
        stroke={LINE}
        strokeWidth={6}
      />
      <Text x={1640} y={420} size={28} fill="#5C5C66" anchor="start" opacity={enter(2)}>
        cause
      </Text>
      <Text x={1640} y={620} size={28} fill="#5C5C66" anchor="start" opacity={enter(3)}>
        cause
      </Text>
      <Text x={1550} y={830} size={36} fill={RED} opacity={enter(4) * (1 - enter(5))}>
        Error ではないので止まる
      </Text>
      <Text x={1550} y={830} size={36} fill={GREEN} opacity={enter(5)}>
        元の理由に戻れた
      </Text>
    </svg>
  );
}
