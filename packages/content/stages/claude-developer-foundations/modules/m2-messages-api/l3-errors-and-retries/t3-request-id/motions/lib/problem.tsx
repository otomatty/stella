import { CodePane } from "../../../../../../../../remotion/lib/code-pane";
import { colors, Label } from "./parts";
import { Appear } from "./shared";

export const items = [
  { id: "A", lines: ["応答の request ID を", "ログに残して添える"] },
  { id: "B", lines: ["エラーの回数を数えて", "問い合わせに添える"] },
  { id: "C", lines: ["モデル ID だけを", "問い合わせに添える"] },
];

/** 左半分。失敗した呼び出しと、いまのログ。 */
export function Problem({
  show = 1,
  time,
  lit,
  frame = 0,
}: {
  show?: number;
  time: number;
  lit?: { at: number; lines: number[] }[];
  frame?: number;
}) {
  return (
    <g>
      <Appear x={100} y={0} amount={show}>
        <Label y={250} text="注文 R42 の呼び出しが失敗しました" size={34} anchor="start" />
        <Label y={310} text="いまのログ" size={30} anchor="start" color={colors.muted} />
        <CodePane
          lines={["21:06 エラー"]}
          x={0}
          y={340}
          width={760}
          time={time}
          lit={lit}
          fontSize={40}
        />
        <rect
          x={-8}
          y={332}
          width={776}
          height={126}
          rx={18}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          opacity={frame}
        />
      </Appear>
    </g>
  );
}
