import { useId } from "react";
import { colors } from "./objects";

export const CUT_TEXT = "返品は、注文履歴の画面から申し込めます。届いた日から";
export const LONG_TEXT = `${CUT_TEXT}8日以内に`;
export const UNWRITTEN = "申し込んでください。";
export const SHORT_TEXT = "返品の受付は8日以内です。";
export const FAINT = "#C8C8CE";

const advance = (char: string, font: number) => (/^[\x20-\x7e]$/u.test(char) ? 0.6 : 1) * font;
export const tapeTextWidth = (text: string, font: number) =>
  Array.from(text).reduce((sum, char) => sum + advance(char, font), 0);
export const tapeLength = (text: string, font = 36) => tapeTextWidth(text, font) + 32;

/** 短い窓では書いた文字を左へ送り、末尾を見せる。目盛りは概念図で実際の分割ではない。 */
export function PaperTape({
  text,
  written,
  width,
  font = 36,
  scroll = false,
  minLength = 24,
}: {
  text: string;
  written: number;
  width: number;
  font?: number;
  scroll?: boolean;
  minLength?: number;
}) {
  const clip = useId();
  const chars = Array.from(text);
  const count = Math.floor(chars.length * written);
  const shown = chars.slice(0, count).join("");
  const inkWidth = tapeTextWidth(shown, font);
  const length = scroll
    ? 24 + (width - 24) * written
    : Math.min(width, Math.max(minLength, inkWidth + 32));
  const shift = scroll ? Math.max(0, inkWidth + 32 - length) : 0;
  let cursor = 16;
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <rect width={length} height={64} />
        </clipPath>
      </defs>
      <rect width={length} height={64} fill={colors.gray} />
      <g clipPath={`url(#${clip})`}>
        <g transform={`translate(${-shift} 0)`}>
          {chars.slice(0, count).map((char, index) => {
            const x = cursor;
            cursor += advance(char, font);
            return (
              <g key={x}>
                <text x={x} y={43} fontSize={font} fill={colors.ink}>
                  {char}
                </text>
                {index % 2 === 1 ? (
                  <path d={`M ${cursor} 53 V 61`} stroke="#B6B6C1" strokeWidth={1.5} />
                ) : null}
              </g>
            );
          })}
        </g>
      </g>
    </g>
  );
}

export function LimitLine({
  height,
  highlight = 0,
  label = "max_tokens",
}: {
  height: number;
  highlight?: number;
  label?: string;
}) {
  // 「max_tokens」は 156+36=192。場面2の札の幅を保つ。
  const box =
    Array.from(label).reduce((sum, char) => sum + (/^[\x20-\x7e]$/u.test(char) ? 0.6 : 1), 0) * 26 +
    36;
  return (
    <g>
      <path
        d={`M 0 0 V ${height}`}
        stroke={colors.accent}
        strokeWidth={4}
        strokeDasharray="10 10"
      />
      <rect x={-box / 2} y={-60} width={box} height={42} rx={10} fill="white" />
      <text y={-31} textAnchor="middle" fontSize={26} fill={colors.ink}>
        {label}
      </text>
      <rect
        x={-box / 2 - 4}
        y={-64}
        width={box + 8}
        height={50}
        rx={12}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={highlight}
      />
    </g>
  );
}
