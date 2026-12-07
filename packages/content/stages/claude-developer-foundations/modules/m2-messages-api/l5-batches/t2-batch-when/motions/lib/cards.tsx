import { colors, MONO, Pill } from "./parts";
import { Appear } from "./shared";

/** リクエスト・結果のカード。中心が (x, y)。`tag` があれば上に札を付ける。 */
export function Card({
  x,
  y,
  title,
  tag,
  tagColor = colors.blue,
  band = colors.violet,
  amount = 1,
  frame = 0,
  width = 300,
  height = 120,
  opacity = 1,
}: {
  x: number;
  y: number;
  title: string;
  tag?: string;
  tagColor?: string;
  band?: string;
  amount?: number;
  frame?: number;
  width?: number;
  height?: number;
  opacity?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={14}
        fill={colors.gray}
      />
      <rect x={-width / 2} y={-height / 2} width={12} height={height} rx={6} fill={band} />
      <text
        x={8}
        y={tag ? -8 : 10}
        textAnchor="middle"
        fontSize={30}
        fontWeight={600}
        fill={colors.ink}
      >
        {title}
      </text>
      {tag ? (
        <g transform="translate(8 28)">
          <rect x={-100} y={-24} width={200} height={48} rx={10} fill={tagColor} />
          <text
            y={9}
            textAnchor="middle"
            fontSize={26}
            fontWeight={700}
            fontFamily={MONO}
            fill="white"
          >
            {tag}
          </text>
        </g>
      ) : null}
      <rect
        x={-width / 2 - 6}
        y={-height / 2 - 6}
        width={width + 12}
        height={height + 12}
        rx={18}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </Appear>
  );
}

export { Pill };
