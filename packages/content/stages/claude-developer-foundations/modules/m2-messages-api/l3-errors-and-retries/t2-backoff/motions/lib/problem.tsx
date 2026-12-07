import { CodePane } from "../../../../../../../../remotion/lib/code-pane";
import { colors, Label } from "./parts";
import { Appear } from "./shared";

export const items = [
  { id: "A", lines: ["20 秒待ってから、", "送り直す"] },
  { id: "B", lines: ["1 秒後に、", "倍々の間隔で送る"] },
  { id: "C", lines: ["待たずに、", "すぐ送り直す"] },
];

const lines = ["status: 429", "retry-after: 20"];

/** 左半分。注文 R42 の応答と、送り直しの上限。 */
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
        <Label x={0} y={250} text="注文 R42 の応答" size={34} anchor="start" />
        <CodePane lines={lines} x={0} y={290} width={800} time={time} lit={lit} fontSize={40} />
        <Label
          x={0}
          y={560}
          text="送り直しの上限は 3 回です"
          size={34}
          anchor="start"
          color={colors.muted}
        />
        <rect
          x={-8}
          y={282}
          width={816}
          height={196}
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
