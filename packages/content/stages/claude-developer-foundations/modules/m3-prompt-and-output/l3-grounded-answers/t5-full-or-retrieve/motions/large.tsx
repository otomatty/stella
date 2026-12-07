// 文と動きの対応 (上に大量の商品の資料の束、下にリクエストの箱)
// 0 「大量の商品の資料は、毎回すべて入れると費用が増えます。」束からリクエストの箱へ橙の矢印が伸び、箱が橙で埋まり、橙の札「費用が増える」が出る。
// 1 「入れる量が増えるほど、中の情報を思い出す力も落ちます。」箱の中が薄くなり、紫の札「思い出す力が落ちる」が出る。
// (コンテキストの劣化を呼ぶ文は用語の表示で、部品の文には数えない)
// 2 「毎日変わる資料は、質問を受けてから、要る部分だけを探して入れます。」束の中の 2 枚がピンクで選ばれ、箱が 2 枚だけになる。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, Pill } from "./lib/kit";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Large({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.6, 4.4]);
  const fade = progress(at(1), 0, 0.5);
  const pick = progress(at(2), 0, 0.5);
  return (
    <Stage>
      <Appear x={960} y={290} amount={progress(at(0), 0, 0.45)}>
        {[3, 2, 1, 0].map((k) => (
          <rect
            key={k}
            x={-300 + k * 16}
            y={-140 - k * 16}
            width={600}
            height={280}
            rx={16}
            fill={colors.paper}
            stroke={colors.faint}
            strokeWidth={3}
          />
        ))}
        <text x={-270} y={-80} fontSize={34} fontWeight={700} fill={colors.muted}>
          商品の資料 (数万ページ)
        </text>
        <g opacity={pick}>
          {[0, 1].map((i) => (
            <rect
              key={i}
              x={-270}
              y={-30 + i * 64}
              width={500}
              height={48}
              rx={10}
              fill={colors.accent}
              opacity={0.3}
            />
          ))}
        </g>
      </Appear>
      <Appear x={960} y={780} amount={progress(at(0), 0.3, 0.45)}>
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
        <g opacity={progress(at(0), 0.8, 0.4) * (1 - fade * 0.7) * (1 - pick)}>
          <rect
            x={-310}
            y={-30}
            width={620}
            height={120}
            rx={12}
            fill={colors.amber}
            opacity={0.85}
          />
        </g>
        <g opacity={pick}>
          <rect
            x={-310}
            y={-30}
            width={620}
            height={52}
            rx={12}
            fill={colors.amber}
            opacity={0.85}
          />
          <rect
            x={-310}
            y={38}
            width={620}
            height={52}
            rx={12}
            fill={colors.amber}
            opacity={0.85}
          />
        </g>
      </Appear>
      <Arrow
        x1={960}
        y1={470}
        x2={960}
        y2={640}
        amount={progress(at(0), 0.3, 0.5)}
        color={colors.amber}
      />
      <Appear x={1420} y={780} amount={progress(at(0), 1.4, 0.4)}>
        <Pill text="費用が増える" color={colors.amber} mono={false} />
      </Appear>
      <Appear x={1420} y={700} amount={progress(at(1), 0.4, 0.4)}>
        <Pill text="思い出す力が落ちる" color={colors.violet} mono={false} />
      </Appear>
    </Stage>
  );
}
