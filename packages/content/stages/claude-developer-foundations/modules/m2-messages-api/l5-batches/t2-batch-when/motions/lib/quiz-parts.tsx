import { CodePane } from "../../../../../../../../remotion/lib/code-pane";
import type { Choice } from "./quiz-kit";
import { colors } from "./parts";
import { Appear } from "./shared";

export const choices: readonly Choice[] = [
  { id: "A", lines: ["問い合わせの番号から、", "リクエストごとに作る"] },
  { id: "B", lines: ["結果は送った順に並ぶので、", "順番で結び付ける"] },
  { id: "C", lines: ["custom_id を外して、", "params に番号を書く"] },
];

/** 左半分。運用チームの連絡と、いまのコード。 */
export function Problem({
  bubble = 1,
  code = 1,
  time,
  frame = 0,
}: {
  bubble?: number;
  code?: number;
  time: number;
  frame?: number;
}) {
  return (
    <g>
      <Appear x={100} y={0} amount={bubble}>
        <text y={250} fontSize={28} fill={colors.ink}>
          運用チームの連絡
        </text>
        <rect x={0} y={280} width={900} height={150} rx={22} fill={colors.blue} />
        <text x={450} y={338} textAnchor="middle" fontSize={36} fontWeight={600} fill="white">
          どの結果が、どの問い合わせの
        </text>
        <text x={450} y={392} textAnchor="middle" fontSize={36} fontWeight={600} fill="white">
          ものか、分かりません
        </text>
      </Appear>
      <Appear x={100} y={0} amount={code}>
        <text y={520} fontSize={28} fill={colors.ink}>
          いまのコード
        </text>
        <CodePane
          lines={['custom_id: "nightly",']}
          x={0}
          y={550}
          width={900}
          fontSize={36}
          time={time}
        />
        <rect
          x={-6}
          y={544}
          width={912}
          height={120}
          rx={16}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          opacity={frame}
        />
      </Appear>
    </g>
  );
}
