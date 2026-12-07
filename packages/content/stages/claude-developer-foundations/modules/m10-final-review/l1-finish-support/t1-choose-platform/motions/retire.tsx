// 文と動きの対応 (表)
// 0 「3 つ目は、モデルの廃止日を決める運営元です。」表の 3 行目の項目名が出る。1・2 行目は薄くする。
// 1 「廃止日は、Google Cloud なら Google が決めます。」3 行目の Google Cloud の欄。
// 2 「Bedrock なら、AWS の案内で、廃止日を調べます。」Amazon Bedrock の欄が出て、ピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, ItemsTable, progress, Stage, useBeats } from "./lib/kit";

export default function Retire({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.2, 3.6]);
  const d = progress(at(0), 0, 0.4);
  return (
    <Stage>
      <ItemsTable
        cx={960}
        cellW={520}
        top={280}
        font={34}
        labels={[1, 1, progress(at(0), 0.2, 0.4)]}
        rows={[1, 1, progress(at(1), 0, 0.4)]}
        bedrock={[1, 1, progress(at(2), 0, 0.4)]}
        dim={[d, d, 0]}
      />
      <g opacity={progress(at(2), 0.8, 0.3)}>
        <rect
          x={965}
          y={734}
          width={540}
          height={116}
          rx={18}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
        />
      </g>
    </Stage>
  );
}
