// 文と動きの対応
// 0 「切れたと分かったら、次の手を選べます。」左に「途中まで」の札。
// 1 「max_tokens を上げて、送り直す方法があります。」上の札と矢印。
// 2 「受け取った分に続けて、書かせる方法もあります。」下の札と矢印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, cutPill, MONO, StatusPill } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const PILL = { x: 400, y: 520 };
const OPTIONS = [
  { y: 330, key: "max_tokens", rest: " を上げて、送り直す" },
  { y: 640, key: "", rest: "受け取った分に続けて、書かせる" },
];

function Arrow({ toY, amount }: { toY: number; amount: number }) {
  const path = `M ${PILL.x + 130} ${PILL.y} C 760 ${PILL.y}, 700 ${toY}, 850 ${toY}`;
  return (
    <g fill="none" strokeLinecap="round" opacity={amount}>
      <path
        d={path}
        stroke={colors.ink}
        strokeWidth={6}
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1 - amount}
      />
      <path
        d={`M 826 ${toY - 16} L 852 ${toY} L 826 ${toY + 16}`}
        stroke={colors.ink}
        strokeWidth={6}
      />
    </g>
  );
}

export default function NextStep({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <StatusPill {...cutPill} font={36} x={PILL.x} y={PILL.y} amount={progress(at(0), 0, 0.45)} />
      {OPTIONS.map((option, i) => {
        const amount = progress(at(i + 1), 0, 0.45);
        return (
          <g key={option.rest}>
            <Arrow toY={option.y} amount={progress(at(i + 1), 0, 0.5)} />
            <Appear x={1300} y={option.y} amount={amount}>
              <rect x={-440} y={-75} width={880} height={150} rx={20} fill={colors.gray} />
              <text y={14} textAnchor="middle" fontSize={40} fill={colors.ink}>
                {option.key ? (
                  <tspan fontFamily={MONO} fontWeight={600} fill={colors.ink}>
                    {option.key}
                  </tspan>
                ) : null}
                {option.rest}
              </text>
            </Appear>
          </g>
        );
      })}
    </Stage>
  );
}
