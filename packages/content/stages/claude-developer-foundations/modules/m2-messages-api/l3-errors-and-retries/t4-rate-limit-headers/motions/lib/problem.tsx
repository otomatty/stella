import { CodePane } from "../../../../../../../../remotion/lib/code-pane";
import { colors, Label } from "./parts";
import { Appear } from "./shared";

export const items = [
  { id: "A", lines: ["トークンに余裕があるので、", "今の速さを保つ"] },
  { id: "B", lines: ["残りの件数が少ないので、", "次の送信を遅らせる"] },
  { id: "C", lines: ["出力の上限を小さくして、", "今の速さを保つ"] },
];

export const record = [
  "HTTP 200",
  "anthropic-ratelimit-requests-remaining: 1",
  "anthropic-ratelimit-tokens-remaining: 18000",
];

/** 左半分。直近の応答のヘッダー。 */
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
      <Appear x={60} y={0} amount={show}>
        <Label y={290} text="直近の応答のヘッダー" size={34} anchor="start" />
        <CodePane
          lines={record}
          x={0}
          y={330}
          width={800}
          time={time}
          lit={lit}
          fontSize={26}
          underlines={[]}
        />
        <Label
          y={560}
          text="夜間の処理で、次の送信の前です"
          size={30}
          anchor="start"
          color={colors.muted}
        />
        <rect
          x={-8}
          y={322}
          width={816}
          height={178}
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
