import { Appear } from "./shared";
import { Check, colors, Cross, MONO } from "./ui";

export const TOOLS = ["Read", "Grep", "Glob", "Edit", "Write", "Bash"] as const;
export type Tool = (typeof TOOLS)[number];
export type CardState = {
  color?: string;
  /** 0〜1。1 で薄い点線の枠だけになる (Claude から見えない)。 */
  ghost?: number;
  mark?: "check" | "cross";
  markAmt?: number;
  sub?: string;
  subColor?: string;
  subAmt?: number;
  sub2?: string;
  sub2Amt?: number;
};

const XS = [1230, 1490, 1750];
const YS = [420, 700];

/** ツールの札 6 枚。x=1110..1870。札の下の説明は 26px。 */
export function Palette({
  amount = 1,
  states = {},
}: {
  amount?: number;
  states?: Partial<Record<Tool, CardState>>;
}) {
  return (
    <g>
      {TOOLS.map((tool, i) => {
        const s = states[tool] ?? {};
        const ghost = s.ghost ?? 0;
        return (
          <Appear key={tool} x={XS[i % 3]} y={YS[Math.floor(i / 3)]} amount={amount}>
            <g opacity={1 - ghost * 0.65}>
              <rect
                x={-120}
                y={-60}
                width={240}
                height={120}
                rx={16}
                fill="white"
                stroke={s.color ?? colors.gray}
                strokeWidth={5}
                strokeDasharray={ghost > 0.5 ? "10 8" : undefined}
              />
              <text
                y={12}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={34}
                fontWeight={600}
                fill={colors.ink}
              >
                {tool}
              </text>
            </g>
            {s.mark === "check" ? (
              <Check x={-78} y={-34} amount={s.markAmt ?? 1} size={16} />
            ) : null}
            {s.mark === "cross" ? <Cross x={86} y={-34} amount={s.markAmt ?? 1} size={14} /> : null}
            {s.sub ? (
              <g opacity={s.subAmt ?? 1}>
                <text
                  y={106}
                  textAnchor="middle"
                  fontSize={26}
                  fontWeight={600}
                  fill={s.subColor ?? colors.ink}
                >
                  {s.sub}
                </text>
              </g>
            ) : null}
            {s.sub2 ? (
              <g opacity={s.sub2Amt ?? 1}>
                <text
                  y={142}
                  textAnchor="middle"
                  fontSize={26}
                  fontWeight={600}
                  fill={colors.claude}
                >
                  {s.sub2}
                </text>
              </g>
            ) : null}
          </Appear>
        );
      })}
    </g>
  );
}
