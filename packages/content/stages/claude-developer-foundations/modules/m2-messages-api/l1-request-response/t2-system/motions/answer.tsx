import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { colors, MessageCard } from "./lib/objects";
import { FieldLabel, QuizCard } from "./lib/quiz-card";
import { Appear, flight, progress, Stage, useBeats } from "./lib/shared";
import { ROLE_LINES, ROLE_TEXT, RoleCard } from "./lib/system";

const laterTurns = [
  { turn: 2, text: "A-1024 です" },
  { turn: 3, text: "届け先を変えられますか" },
];

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [0.6, 2, 1, 2.8]);
  // 役割の行が離れてから質問を上げ、移動中も行同士を重ねない。
  const split = progress(at(1), 0.45, 0.4);
  const lift = progress(at(1), 0, 0.9);
  const role = flight({ x: 725, y: 455 }, { x: 650, y: 300 }, lift, 0);
  const black = progress(at(1), 1.2, 0.4);
  const clearA = progress(at(3), 0, 0.35);
  return (
    <Stage>
      <QuizCard
        split={split}
        roleOpacity={at(1) >= 0 ? 0 : 1}
        titleOpacity={1 - progress(at(1), 0, 0.3)}
      />
      {at(1) >= 0 ? (
        <g transform={`translate(${role.x} ${role.y})`}>
          <Appear amount={black}>
            <RoleCard />
          </Appear>
          {/* 元の2行の位置から持ち上げ、黒いカードの文字に引き継ぐ。 */}
          <g opacity={1 - progress(at(1), 0.9, 0.3)}>
            {ROLE_LINES.map((line, row) => (
              <text
                key={line}
                y={(-14 + row * 28) * 2.5}
                textAnchor="middle"
                fontSize={47.5}
                fontWeight={600}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
          </g>
        </g>
      ) : null}
      <Appear x={180} y={300} amount={progress(at(1), 1.2, 0.4)}>
        <FieldLabel text="system" />
      </Appear>
      <Appear x={180} y={540} amount={progress(at(1), 0.4, 0.4)}>
        <FieldLabel text="messages" />
      </Appear>
      {laterTurns.map(({ turn, text }, index) => (
        <Appear
          key={turn}
          x={650}
          y={740 + index * 115}
          amount={progress(at(2), index * 0.4, 0.4)}
          opacity={1 - clearA}
        >
          <text x={-455} y={9} textAnchor="middle" fontSize={24} fill={colors.ink}>
            {turn} 回目
          </text>
          <rect x={-375} y={-43} width={750} height={86} rx={14} fill={colors.user} />
          <rect x={-356} y={-16} width={62} height={32} rx={8} fill="white" />
          <text
            x={-325}
            y={7}
            textAnchor="middle"
            fontSize={20}
            fontWeight={600}
            fill={colors.user}
          >
            user
          </text>
          {/* 各発言の先頭に同じ役割が混ざる。帯は青地に白を重ねてから薄いマゼンタ。 */}
          <rect x={-272} y={-35} width={626} height={34} rx={6} fill="white" />
          <rect
            x={-272}
            y={-35}
            width={626}
            height={34}
            rx={6}
            fill={colors.accent}
            opacity={0.18}
          />
          <text x={-258} y={-10} fontSize={24} fill={colors.ink}>
            {ROLE_TEXT}
          </text>
          <text x={-258} y={29} fontSize={26} fontWeight={600} fill="white">
            {text}
          </text>
        </Appear>
      ))}
      <Appear x={650} y={760} amount={progress(at(3), 0.4, 0.4)}>
        <MessageCard
          message={{
            id: "assistant-place",
            role: "assistant",
            lines: ["注文番号を", "教えてください"],
          }}
          width={750}
          fontSize={28}
        />
        <g transform="translate(0 86)">
          <rect x={-180} y={-22} width={360} height={44} rx={10} fill="white" />
          <text y={8} textAnchor="middle" fontSize={26} fontWeight={600} fill={colors.assistant}>
            Claude の発言の場所
          </text>
        </g>
      </Appear>
      <Choices answer={progress(at(0))} rejectA={progress(at(2))} rejectC={progress(at(3))} />
    </Stage>
  );
}
