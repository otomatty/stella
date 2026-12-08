// 文と動きの対応 (左に小さな規約、下にリクエストの箱)
// 0 「小さな規約は、全文をそのままリクエストに入れます。」規約のシートからリクエストの箱へ青の矢印が伸び、箱に全文が入る。終わりごろに青の札「キャッシュ」が付く。
// (プロンプトキャッシュを呼ぶ文は用語の表示で、部品の文には数えない)
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, Pill, Sheet } from "./lib/kit";
import { clauses } from "./lib/data";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Small({ beats }: MotionProps) {
  const at = useBeats(beats, [4.8]);
  return (
    <Stage>
      <Appear x={960} y={300} amount={progress(at(0), 0, 0.45)}>
        <Sheet width={640} title="返品規約" rows={clauses.map((text) => ({ text }))} />
      </Appear>
      <Appear x={960} y={760} amount={progress(at(0), 0.5, 0.45)}>
        <rect
          x={-340}
          y={-120}
          width={680}
          height={240}
          rx={20}
          fill="white"
          stroke={colors.muted}
          strokeWidth={5}
        />
        <text x={-310} y={-68} fontSize={30} fontWeight={700} fill={colors.muted}>
          リクエスト
        </text>
        <rect x={-310} y={-30} width={620} height={120} rx={12} fill={colors.blue} opacity={0.85} />
        <text x={-280} y={40} fontSize={34} fontWeight={600} fill="white">
          返品規約の全文
        </text>
      </Appear>
      <Arrow
        x1={960}
        y1={470}
        x2={960}
        y2={620}
        amount={progress(at(0), 0.5, 0.5)}
        color={colors.blue}
      />
      <Appear x={1420} y={760} amount={progress(at(0), 3.0, 0.4)}>
        <Pill text="キャッシュ" color={colors.blue} mono={false} />
      </Appear>
    </Stage>
  );
}
