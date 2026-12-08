import { Appear } from "./shared";
import { Check, Chip, colors, Cross, options } from "./parts";

// 設問のカード。原点はカードの中心。カードは [100,190,1000,550]、選択肢の行は [130,350,840,100] から 120 ずつ下へ。
export const CARD = { x: 600, y: 465, width: 1000, height: 550 };
const ROW_Y = [-115, 5, 125];

export function QuestionCard({
  frame = 1,
  body = 1,
  cross = 0,
  check = 0,
}: {
  frame?: number;
  body?: number;
  cross?: number;
  check?: number;
}) {
  return (
    <Appear x={CARD.x} y={CARD.y} amount={frame}>
      <g transform="translate(-500 -319)">
        <Chip label="D8・ツールと MCP" color={colors.muted} />
      </g>
      <rect
        x={-500}
        y={-275}
        width={1000}
        height={550}
        rx={18}
        fill="white"
        stroke={colors.faint}
        strokeWidth={4}
      />
      <g opacity={body}>
        <text x={-460} y={-205} fontSize={30} fontWeight={700} fill={colors.ink}>
          Claude が注文照会ツールの呼び出しを求めました。
        </text>
        <text x={-460} y={-155} fontSize={30} fontWeight={700} fill={colors.ink}>
          次のリクエストで、結果をどう返しますか。
        </text>
        {options.map((option, i) => (
          <g key={option.id}>
            <rect x={-470} y={ROW_Y[i]} width={840} height={100} rx={14} fill={colors.gray} />
            <circle cx={-415} cy={ROW_Y[i] + 50} r={28} fill={colors.muted} />
            <text
              x={-415}
              y={ROW_Y[i] + 60}
              textAnchor="middle"
              fontSize={30}
              fontWeight={600}
              fill="white"
            >
              {option.id}
            </text>
            <text x={-360} y={ROW_Y[i] + 60} fontSize={28} fill={colors.ink}>
              {option.text}
            </text>
          </g>
        ))}
      </g>
      <Cross x={435} y={ROW_Y[0] + 50} amount={cross} />
      <Check x={435} y={ROW_Y[1] + 50} amount={check} />
    </Appear>
  );
}
