import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const ink = "#0E0E10";
const violet = "#8330C7";
const pink = "#E62F9A";
const green = "#16a34a";
const red = "#e5342b";
const fontSize = 56;
const codeX = 440;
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

const nameX = codeX + codeWidth("function welcome(");
const nameCenter = nameX + codeWidth("name") / 2;
const typeX = nameX + codeWidth("name: ");
const typeCenter = typeX + codeWidth("string") / 2;
const argumentX = codeX + codeWidth("welcome(");
const stringWidth = codeWidth('"ミオ"');
const numberWidth = codeWidth("67");
const stringCenter = argumentX + stringWidth / 2;
const numberCenter = argumentX + numberWidth / 2;
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;
const wave = Array.from(
  { length: 9 },
  (_, i) =>
    `${i === 0 ? "M" : "L"}${argumentX + (numberWidth * i) / 8} ${bottomY + 14 + (i % 2 === 0 ? 0 : 5)}`,
).join(" ");

// 0: コード、1: 受け取る型、2: string の一致、3: number、4: 不一致。
export default function ArgumentCheck({ beats }: MotionProps) {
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
  const annotation = enter(1);
  const stringAppear = enter(2);
  const numberAppear = enter(3);
  const stringFade = interpolate(at(3), [0, 0.2], [1, 0], clamp);
  const numberActive = at(3) >= 0;

  const travel = interpolate(at(2), [0.3, 1.8], [0, 1], clamp);
  // 二次ベジェ曲線で、呼び出しの値から name の真下へ写しを動かします。
  const stringX =
    (1 - travel) ** 2 * stringCenter +
    2 * (1 - travel) * travel * (nameCenter + 100) +
    travel ** 2 * nameCenter;
  const stringY = (1 - travel) ** 2 * bottomY + 2 * (1 - travel) * travel * 540 + travel ** 2 * 430;
  const matched = enter(2, 1.8);

  const rejectAppear = enter(4);
  const excursion = interpolate(at(4), [0, 0.8, 1.6], [0, 1, 0], clamp);
  const rejectFade = interpolate(at(4), [1.4, 1.6], [1, 0], clamp);
  const rejected = enter(4, 1.6);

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
        <CodeText text="function welcome(name: string) {" />
      </g>
      <g opacity={opening} transform={enterTransform(codeX, bottomY, opening)}>
        <CodeText text="welcome(" />
      </g>
      <g opacity={opening * stringFade} transform={enterTransform(argumentX, bottomY, opening)}>
        <CodeText text={'"ミオ");'} />
      </g>
      {numberActive && (
        <g opacity={numberAppear} transform={enterTransform(argumentX, bottomY, numberAppear)}>
          <CodeText text="67);" />
        </g>
      )}

      <g opacity={annotation} transform={enterTransform(nameX, topY + 16, annotation)}>
        <line x1={0} x2={codeWidth("name: string")} stroke={pink} strokeWidth={4} />
      </g>
      <g opacity={annotation} transform={enterTransform(typeCenter, topY - 80, annotation)}>
        <text textAnchor="middle" fontSize={40} fill={violet}>
          受け取る型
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
        opacity={stringAppear * stringFade}
        transform={enterTransform(stringX, stringY, stringAppear)}
      >
        <g transform={`translate(${-stringWidth / 2} 0)`}>
          <CodeText text={'"ミオ"'} />
        </g>
      </g>
      <g opacity={matched * stringFade} transform={enterTransform(1240, 412, matched)} fill={green}>
        <circle cx={0} cy={0} r={26} fill="none" stroke={green} strokeWidth={5} />
        <text x={52} y={16} fontSize={44}>
          型が合う
        </text>
      </g>

      <g
        opacity={numberAppear}
        transform={enterTransform(numberCenter, bottomY + 100, numberAppear)}
        fill={violet}
      >
        <g transform={`translate(${-codeWidth("number", 40) / 2} 0)`}>
          <CodeText text="number" size={40} />
        </g>
      </g>
      <g
        opacity={rejectAppear * rejectFade}
        transform={enterTransform(numberCenter, bottomY - 105 * excursion, rejectAppear)}
      >
        <g transform={`translate(${-numberWidth / 2} 0)`}>
          <CodeText text="67" />
        </g>
      </g>
      <g
        opacity={rejected}
        transform={`translate(${numberCenter} ${bottomY + 16}) scale(${0.94 + 0.06 * rejected}) translate(${-numberCenter} ${-bottomY - 16})`}
      >
        <path d={wave} fill="none" stroke={red} strokeWidth={4} strokeLinejoin="round" />
      </g>
      <g
        opacity={rejected}
        transform={enterTransform(numberCenter - 100, 830, rejected)}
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
