import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const ink = "#0E0E10";
const violet = "#8330C7";
const pink = "#E62F9A";
const green = "#16a34a";
const red = "#e5342b";
const fontSize = 48;
const codeX = 180;
const topY = 330;
const bottomY = 640;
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

const annotationX = codeX + codeWidth("function total(price: number, count: number)");
const typeX = annotationX + codeWidth(": ");
const typeCenter = typeX + codeWidth("number") / 2;
const valueX = codeX + codeWidth("  return ");
const numberValue = "price * count";
// biome-ignore lint/suspicious/noTemplateCurlyInString: 教材に表示するコードなので、式を展開せず文字列として扱います。
const stringValue = "`${price * count}円`";
const numberWidth = codeWidth(numberValue);
const stringWidth = codeWidth(stringValue);
const numberCenter = valueX + numberWidth / 2;
const stringCenter = valueX + stringWidth / 2;
const matchWidth = 26 * 2 + 26 + codeWidth("型が合う", 44);
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;
const wave = Array.from(
  { length: 49 },
  (_, i) =>
    `${i === 0 ? "M" : "L"}${valueX + (stringWidth * i) / 48} ${bottomY + 14 + (i % 2 === 0 ? 0 : 5)}`,
).join(" ");

// 0: 返す型、1: number の一致、2: string へ変更、3: 不一致。
export default function ReturnCheck({ beats }: MotionProps) {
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
            config: { damping: 24, overshootClamping: true },
          }),
        );
  const opening = enter(0);
  const annotation = enter(0);
  const numberAppear = enter(1);
  const stringAppear = enter(2, 0.2);
  const numberFade = interpolate(at(2), [0, 0.2], [1, 0], clamp);
  const stringFade = interpolate(at(2), [0, 0.2], [0, 1], clamp);

  const travel = interpolate(at(1), [0.3, 1.8], [0, 1], clamp);
  // 二次ベジェ曲線で、返す値から戻り値の型 number の真下へ写しを動かします。
  const numberX =
    (1 - travel) ** 2 * numberCenter +
    2 * (1 - travel) * travel * (numberCenter + 100) +
    travel ** 2 * typeCenter;
  const numberY = (1 - travel) ** 2 * bottomY + 2 * (1 - travel) * travel * 540 + travel ** 2 * 430;
  // 元の行と文字の高さが重ならない位置から写しを出します。
  const numberLift = interpolate(bottomY - numberY, [56, 72], [0, 1], clamp);
  const matched = enter(1, 1.8);

  const rejectAppear = enter(3);
  const excursion = interpolate(at(3), [0, 0.8, 1.6], [0, 1, 0], clamp);
  const rejectFade = interpolate(at(3), [1.4, 1.6], [1, 0], clamp);
  const rejectLift = interpolate(105 * excursion, [56, 72], [0, 1], clamp);
  const rejected = enter(3, 1.6);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {/* y=960 以降は字幕用。コードの外側に背景の面は置きません。 */}
      <g opacity={opening} transform={enterTransform(960, 160, opening)}>
        <text textAnchor="middle" fontSize={40}>
          実行前の型の確認
        </text>
      </g>
      <g opacity={opening} transform={enterTransform(codeX, topY, opening)}>
        <CodeText text="function total(price: number, count: number): number {" />
      </g>
      <g opacity={opening} transform={enterTransform(codeX, bottomY, opening)}>
        <CodeText text="  return " />
        <g transform={`translate(${valueX - codeX} 0)`}>
          <g opacity={numberFade}>
            <CodeText text={`${numberValue};`} />
          </g>
          <g opacity={stringFade}>
            <CodeText text={`${stringValue};`} />
          </g>
        </g>
      </g>

      <g opacity={annotation} transform={enterTransform(annotationX, topY + 16, annotation)}>
        <line x1={0} x2={codeWidth(": number")} stroke={pink} strokeWidth={4} />
      </g>
      <g opacity={annotation} transform={enterTransform(typeCenter, topY - 80, annotation)}>
        <text textAnchor="middle" fontSize={40} fill={violet}>
          返す型
        </text>
      </g>

      <g
        opacity={numberAppear * numberFade}
        transform={enterTransform(numberCenter, bottomY + 100, numberAppear)}
        fill={violet}
      >
        <g transform={`translate(${-codeWidth("number", 40) / 2} 0)`}>
          <CodeText text="number" size={40} />
        </g>
      </g>
      <g
        opacity={numberAppear * numberFade * numberLift}
        transform={enterTransform(numberX, numberY, numberAppear)}
      >
        <g transform={`translate(${-numberWidth / 2} 0)`}>
          <CodeText text={numberValue} />
        </g>
      </g>
      <g
        opacity={matched * numberFade}
        transform={enterTransform(typeCenter, 510, matched)}
        fill={green}
      >
        {/* ○ と説明を横に並べ、組全体の中央を写しの中央にそろえます。 */}
        <circle
          cx={-matchWidth / 2 + 26}
          cy={-16}
          r={26}
          fill="none"
          stroke={green}
          strokeWidth={5}
        />
        <text x={-matchWidth / 2 + 26 * 2 + 26} y={0} fontSize={44}>
          型が合う
        </text>
      </g>

      <g
        opacity={stringAppear * stringFade}
        transform={enterTransform(stringCenter, bottomY + 100, stringAppear)}
        fill={violet}
      >
        <g transform={`translate(${-codeWidth("string", 40) / 2} 0)`}>
          <CodeText text="string" size={40} />
        </g>
      </g>
      <g
        opacity={rejectAppear * rejectFade * rejectLift}
        transform={enterTransform(stringCenter, bottomY - 105 * excursion, rejectAppear)}
      >
        <g transform={`translate(${-stringWidth / 2} 0)`}>
          <CodeText text={stringValue} />
        </g>
      </g>
      <g
        opacity={rejected}
        transform={`translate(${stringCenter} ${bottomY + 16}) scale(${0.94 + 0.06 * rejected}) translate(${-stringCenter} ${-bottomY - 16})`}
      >
        <path d={wave} fill="none" stroke={red} strokeWidth={4} strokeLinejoin="round" />
      </g>
      <g
        opacity={rejected}
        transform={enterTransform(stringCenter - 100, 814, rejected)}
        fill={red}
      >
        <path d="M-21 -21 L21 21 M21 -21 L-21 21" stroke={red} strokeWidth={6} />
        <text x={52} y={16} fontSize={44}>
          型が合わない
        </text>
      </g>
    </svg>
  );
}
