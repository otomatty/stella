// 文と動きの対応 (注文サポートの使用量の集計 1 枚で、場面 → やりたいこと → 問い)
// 0 「注文サポートの使用量を、1,000 件ぶん集計しました。」集計の紙が出る。
// 1 「トークンは、4 つの項目に分かれています。」4 つの項目の並びをピンクの枠で囲む。
// 2 「費用を、下げたいと思います。」右に「費用」と下向きの緑の矢印の札。
// 3 「どの項目から直せばよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, DOWN, Focus, ITEMS, QuestionMark } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const SHEET = { x: 280, y: 170, w: 880, h: 640 };
const ROW0 = 400;
const PITCH = 100;

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats);
  const focus = progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3));
  return (
    <Stage>
      <Appear x={SHEET.x + SHEET.w / 2} y={SHEET.y + SHEET.h / 2} amount={progress(at(0), 0, 0.5)}>
        <g transform={`translate(${-(SHEET.x + SHEET.w / 2)} ${-(SHEET.y + SHEET.h / 2)})`}>
          <rect
            x={SHEET.x}
            y={SHEET.y}
            width={SHEET.w}
            height={SHEET.h}
            rx={24}
            fill="white"
            stroke={colors.gray}
            strokeWidth={5}
          />
          <text x={SHEET.x + 50} y={SHEET.y + 80} fontSize={38} fontWeight={700} fill={colors.ink}>
            注文サポートの使用量
          </text>
          <text x={SHEET.x + 50} y={SHEET.y + 130} fontSize={28} fill={colors.cache}>
            問い合わせ 1,000 件の合計
          </text>
          {ITEMS.map((item, i) => (
            <g key={item.id}>
              <circle cx={SHEET.x + 76} cy={ROW0 + i * PITCH - 10} r={16} fill={item.color} />
              <text
                x={SHEET.x + 116}
                y={ROW0 + i * PITCH}
                fontSize={32}
                fontWeight={600}
                fill={colors.ink}
              >
                {item.label}
              </text>
              <text
                x={SHEET.x + SHEET.w - 60}
                y={ROW0 + i * PITCH}
                textAnchor="end"
                fontSize={34}
                fontWeight={700}
                fill={colors.ink}
              >
                {item.tokens}
              </text>
            </g>
          ))}
          <Focus
            x={SHEET.x + 40}
            y={ROW0 - 58}
            width={SHEET.w - 80}
            height={PITCH * 3 + 84}
            amount={focus}
          />
        </g>
      </Appear>
      <Appear x={1400} y={430} amount={progress(at(2), 0, 0.4)}>
        <rect
          x={-120}
          y={-46}
          width={240}
          height={92}
          rx={46}
          fill="white"
          stroke={colors.gray}
          strokeWidth={4}
        />
        <text x={-50} y={13} textAnchor="middle" fontSize={36} fontWeight={700} fill={colors.ink}>
          費用
        </text>
        <path
          d="M 38 -26 V 20 M 18 2 L 38 24 L 58 2"
          fill="none"
          stroke={DOWN}
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Appear>
      <QuestionMark x={1400} y={730} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
