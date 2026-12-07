// 文と動きの対応 (表)
// 0 「2 つ目は、認証に使う情報です。」表の 2 行目の項目名が出る。1 行目は薄くする。
// 1 「Google Cloud では、Google Cloud の認証情報を使います。」2 行目の Google Cloud の欄が出る。
// 2 「Bedrock では、AWS の認証情報を使います。」Amazon Bedrock の欄が出て、ピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, ItemsTable, progress, Stage, useBeats } from "./lib/kit";

export default function Auth({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 3.4, 3.2]);
  return (
    <Stage>
      <ItemsTable
        cx={960}
        cellW={520}
        top={280}
        font={34}
        labels={[1, progress(at(0), 0.2, 0.4), 0]}
        rows={[1, progress(at(1), 0, 0.4), 0]}
        bedrock={[1, progress(at(2), 0, 0.4), 0]}
        dim={[progress(at(0), 0, 0.4), 0, 0]}
      />
      <g opacity={progress(at(2), 0.7, 0.3)}>
        <rect
          x={965}
          y={544}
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
