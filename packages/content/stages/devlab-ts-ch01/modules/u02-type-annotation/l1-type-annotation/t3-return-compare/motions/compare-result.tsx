import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const ink = "#0E0E10";
const violet = "#8330C7";
const blue = "#2563EB";
const grey = "#DDDDE2";
const fontSize = 64;
const expression = "stock >= order";
const expressionX = 960;
const expressionY = 220;
const rowX = 760;
const arrowX = 960;
const arrowWidth = 160;
const valueX = 1290;
const valueWidth = 240;
const valueHeight = 110;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 半角は JetBrains Mono の 0.6em、全角は Noto Sans JP の 1em。
const glyphWidth = (char: string, size: number) => (char.charCodeAt(0) <= 0x7f ? 0.6 : 1) * size;
const codeWidth = (text: string, size = fontSize) =>
  Array.from(text).reduce((width, char) => width + glyphWidth(char, size), 0);

function CodeText({ text, size = fontSize }: { text: string; size?: number }) {
  let x = 0;
  return (
    <text fontSize={size} fontFamily="JetBrains Mono, Noto Sans JP" xmlSpace="preserve">
      {Array.from(text).map((char) => {
        const left = x;
        x += glyphWidth(char, size);
        return (
          <tspan key={left} x={left} y={0}>
            {char}
          </tspan>
        );
      })}
    </text>
  );
}

const expressionLeft = expressionX - codeWidth(expression) / 2;
const stockCenter = expressionLeft + codeWidth("stock") / 2;
const orderCenter = expressionLeft + codeWidth("stock >= ") + codeWidth("order") / 2;
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;
const rows = [
  { beat: 1, text: "5 >= 3", y: 480, result: "true", background: blue, foreground: "#FFFFFF" },
  { beat: 2, text: "2 >= 3", y: 680, result: "false", background: grey, foreground: ink },
] as const;

// 0: 比べる式、1: true の例、2: false の例、3: boolean の型。
export default function CompareResult({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const enter = (index: number, delay = 0) =>
    at(index) < delay
      ? 0
      : Math.min(
          1,
          spring({
            frame: (at(index) - delay) * fps,
            fps,
            durationInFrames: Math.max(1, Math.round(0.3 * fps)),
            config: { damping: 24, overshootClamping: true },
          }),
        );
  const opening = enter(0);
  const labels = enter(0, 0.4);
  const annotation = enter(3);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {/* y=960 以降は字幕用。文字と札はそれぞれの中央を基準に出します。 */}
      <g opacity={opening} transform={enterTransform(expressionX, expressionY, opening)}>
        <g transform={`translate(${-codeWidth(expression) / 2} 0)`}>
          <CodeText text={expression} />
        </g>
      </g>
      <g opacity={labels} transform={enterTransform(stockCenter, 300, labels)} fill={violet}>
        <text textAnchor="middle" fontSize={40}>
          在庫
        </text>
      </g>
      <g opacity={labels} transform={enterTransform(orderCenter, 300, labels)} fill={violet}>
        <text textAnchor="middle" fontSize={40}>
          注文
        </text>
      </g>

      {rows.map((row) => {
        const appear = enter(row.beat);
        const value = enter(row.beat, 1);
        const length = interpolate(at(row.beat), [0.5, 1], [0, arrowWidth], {
          ...clamp,
          easing: Easing.inOut(Easing.cubic),
        });
        const head = Math.min(16, length);
        const arrowPath = [
          `M0 0 H${length}`,
          `M${length - head} ${-head} L${length} 0 L${length - head} ${head}`,
        ].join(" ");

        return (
          <g key={row.result}>
            <g opacity={appear} transform={enterTransform(rowX, row.y + 20, appear)}>
              <g transform={`translate(${-codeWidth(row.text) / 2} 0)`}>
                <CodeText text={row.text} />
              </g>
            </g>
            {length > 0 && (
              <g transform={`translate(${arrowX} ${row.y})`} opacity={0.6}>
                <path
                  d={arrowPath}
                  fill="none"
                  stroke={ink}
                  strokeWidth={5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )}
            <g opacity={value} transform={enterTransform(valueX, row.y, value)}>
              <rect
                x={-valueWidth / 2}
                y={-valueHeight / 2}
                width={valueWidth}
                height={valueHeight}
                rx={24}
                fill={row.background}
              />
              <g
                transform={`translate(${-codeWidth(row.result, 56) / 2} 20)`}
                fill={row.foreground}
              >
                <CodeText text={row.result} size={56} />
              </g>
            </g>
          </g>
        );
      })}

      {/* 枠の中央から拡大し、0.94 倍のときも札との間隔を残します。 */}
      <g opacity={annotation} transform={enterTransform(valueX, 580, annotation)}>
        <rect
          x={-140}
          y={-175}
          width={280}
          height={350}
          rx={28}
          fill="none"
          stroke={violet}
          strokeWidth={4}
        />
      </g>
      <g opacity={annotation} transform={enterTransform(1470, 596, annotation)} fill={violet}>
        <CodeText text="boolean" size={48} />
      </g>
    </svg>
  );
}
