import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Envelope } from "./lib/objects";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const turns = [1, 3, 5];
const bands = [
  { id: "question", role: "user" },
  { id: "ask-number", role: "assistant" },
  { id: "number", role: "user" },
  { id: "ask-address", role: "assistant" },
  { id: "address", role: "user" },
] as const;

export default function EveryTurn({ beats }: MotionProps) {
  const at = useBeats(beats, [3.3, 1.6, 0.6]);
  const mark = progress(at(2));
  return (
    <Stage>
      {turns.map((count, column) => {
        const x = 450 + column * 460;
        const top = 597 - (count - 1) * 34;
        const systemY = top - 47;
        return (
          <g key={count}>
            <Appear x={x} y={740} amount={progress(at(0), column * 0.15, 0.4)}>
              <Envelope open={1} peek={0} />
              <Envelope front />
              <text y={132} textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.ink}>
                {column + 1} 回目
              </text>
            </Appear>
            {bands.slice(0, count).map((message, index) => (
              <Appear
                key={message.id}
                x={x}
                y={610 - index * 34}
                amount={progress(at(0), 0.55 + column * 0.7 + index * 0.2, 0.3)}
              >
                <rect x={-80} y={-13} width={160} height={26} rx={6} fill={colors[message.role]} />
              </Appear>
            ))}
            <Appear
              x={x + 150}
              y={(top + 623) / 2}
              amount={progress(at(0), 0.55 + column * 0.7 + count * 0.2, 0.3)}
            >
              <text y={9} textAnchor="middle" fontSize={28} fill={colors.ink}>
                {count} つ
              </text>
            </Appear>
            <Appear x={x} y={systemY} amount={progress(at(1), column * 0.5, 0.4)}>
              <rect x={-110} y={-34} width={220} height={68} rx={14} fill={colors.ink} />
              <rect x={-49} y={-16} width={98} height={32} rx={8} fill="white" />
              <text y={7} textAnchor="middle" fontSize={22} fontWeight={600} fill={colors.ink}>
                system
              </text>
              <Appear amount={mark}>
                <rect
                  x={-116}
                  y={-40}
                  width={232}
                  height={80}
                  rx={18}
                  fill="none"
                  stroke={colors.accent}
                  strokeWidth={4}
                />
              </Appear>
            </Appear>
            {column === 0 ? (
              <Appear x={x} y={systemY - 84} amount={mark}>
                <rect x={-100} y={-22} width={200} height={44} rx={10} fill="white" />
                <text y={8} textAnchor="middle" fontSize={26} fontWeight={600} fill={colors.accent}>
                  最初から効く
                </text>
              </Appear>
            ) : null}
          </g>
        );
      })}
      <Appear x={910} y={260} amount={progress(at(1), 1.1, 0.4)}>
        <rect x={-90} y={-24} width={180} height={48} rx={10} fill={colors.gray} />
        <text y={9} textAnchor="middle" fontSize={26} fill={colors.ink}>
          同じ中身
        </text>
        {/* 1枚の札から3枚へ。同じ内容を共有する範囲を示す。 */}
        <path
          d="M -460 76 V 56 H 460 V 76 M 0 24 V 56"
          fill="none"
          stroke={colors.gray}
          strokeWidth={3}
        />
      </Appear>
    </Stage>
  );
}
