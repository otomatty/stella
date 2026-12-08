import { CodePane } from "../../../../../../../../remotion/lib/code-pane";
import { colors, Label } from "./parts";
import { Appear } from "./shared";

export const items = [
  { id: "A", lines: ["必要な 2 枚だけを", "添付して送る"] },
  { id: "B", lines: ["12 枚のまま、送り直す", "間隔を長くする"] },
  { id: "C", lines: ["12 枚のまま、", "max_tokens を下げる"] },
];

export const record = ["photos: 12, size: 35 MB, HTTP 413", "photos: 2,  size: 6 MB,  HTTP 200"];

/** 左半分。2 回の送信の記録。 */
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
        <Label y={290} text="返品の問い合わせの送信記録" size={34} anchor="start" />
        <CodePane lines={record} x={0} y={330} width={840} time={time} lit={lit} fontSize={28} />
        <Label
          y={540}
          text="必要な写真は、2 枚です"
          size={30}
          anchor="start"
          color={colors.muted}
        />
        <rect
          x={-8}
          y={322}
          width={856}
          height={146}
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
