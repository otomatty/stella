// 文と動きの対応 (左右に札を 2 枚)
// 0 「strict が保証するのは、入力の型と、必須の項目です。」左の札「守られる」が出る。
// 1 「数の範囲や、文字数の制限は、スキーマに書けません。」右の札「書けない」が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, Mark, Stage, colors, progress, useBeats } from "./lib/kit";

export default function Scope({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.6]);
  const card = (
    x: number,
    title: string,
    color: string,
    items: string[],
    amount: number,
    kind: "ok" | "ng",
  ) => (
    <Appear x={x} y={450} amount={amount}>
      <rect
        x={-380}
        y={-250}
        width={760}
        height={500}
        rx={24}
        fill="white"
        stroke={color}
        strokeWidth={6}
      />
      <text y={-170} textAnchor="middle" fontSize={44} fontWeight={700} fill={color}>
        {title}
      </text>
      {items.map((item, i) => (
        <g key={item}>
          <Mark x={-270} y={-50 + i * 130} kind={kind} />
          <text x={-210} y={-50 + i * 130 + 14} fontSize={44} fill={colors.ink}>
            {item}
          </text>
        </g>
      ))}
    </Appear>
  );
  return (
    <Stage>
      {card(520, "守られる", colors.ok, ["入力の型", "必須の項目"], progress(at(0), 0, 0.5), "ok")}
      {card(
        1400,
        "書けない",
        colors.error,
        ["数の範囲", "文字数の制限"],
        progress(at(1), 0, 0.5),
        "ng",
      )}
      <Chip
        x={960}
        y={820}
        text="strict: true"
        color={colors.accent}
        mono
        font={34}
        amount={progress(at(0), 0.3, 0.4)}
      />
    </Stage>
  );
}
