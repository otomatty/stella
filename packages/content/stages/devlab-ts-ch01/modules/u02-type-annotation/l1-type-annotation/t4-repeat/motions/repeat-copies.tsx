import {
  Easing,
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const ink = "#0E0E10";
const violet = "#8330C7";
const blue = "#2563EB";
const pink = "#E62F9A";
const white = "#FFFFFF";
const fontSize = 64;
const expression = "star.repeat(3)";
const expressionX = 960;
const expressionY = 180;
const sourceX = 480;
const sourceY = 480;
const sourceWidth = 200;
const valueHeight = 120;
const valueX = 1000;
const valueY = 760;
const starSize = 72;
const starSpacing = starSize;
const valuePadding = 140;
const flightRight = 1500;
const flightBottom = 880;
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
          <tspan key={left} x={left} y={0} fontFamily={char === "★" ? "Noto Sans JP" : undefined}>
            {char}
          </tspan>
        );
      })}
    </text>
  );
}

const expressionLeft = -codeWidth(expression) / 2;
const countLeft = expressionLeft + codeWidth("star.repeat(");
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;
const stars = [0, 1, 2, 3, 4] as const;
const curve = (start: number, first: number, second: number, end: number, amount: number) =>
  (1 - amount) ** 3 * start +
  3 * (1 - amount) ** 2 * amount * first +
  3 * (1 - amount) * amount ** 2 * second +
  amount ** 3 * end;

// 元の札の右から出て、名札の右と結果の下を通り、着地点へ下から入ります。
const flightPosition = (targetX: number, travel: number) => {
  if (travel < 0.45) {
    const amount = travel / 0.45;
    return {
      x: curve(sourceX, 720, flightRight, flightRight, amount),
      y: curve(sourceY, sourceY, sourceY, 560, amount),
    };
  }
  if (travel < 0.7) {
    const amount = (travel - 0.45) / 0.25;
    return {
      x: curve(flightRight, flightRight, 1560, 1460, amount),
      y: curve(560, 720, flightBottom, flightBottom, amount),
    };
  }
  const amount = (travel - 0.7) / 0.3;
  return {
    x: curve(1460, targetX, targetX, targetX, amount),
    y: curve(flightBottom, flightBottom, flightBottom, valueY, amount),
  };
};

// 0: 3 つの写し、1: 1 つの文字列、2: 5 回へ変更、3: 元の文字列。
export default function RepeatCopies({ beats }: MotionProps) {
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
  const label = enter(1);
  const annotation = enter(3);
  const valueAppear = interpolate(at(1), [0, 0.5], [0, 1], clamp);
  const countFade = interpolate(at(2), [0, 0.3], [0, 1], clamp);
  const expand = interpolate(at(2), [0.3, 0.9], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const valueWidth = (3 + 2 * expand) * starSpacing + valuePadding;
  const starColor = interpolateColors(valueAppear, [0, 1], [ink, white]);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960 以降は字幕用。数字だけを入れ替え、式の中央を動かしません。 */}
      <g opacity={opening} transform={enterTransform(expressionX, expressionY, opening)}>
        <g transform={`translate(${expressionLeft} 0)`}>
          <CodeText text="star.repeat(" />
        </g>
        <g transform={`translate(${countLeft} 0)`}>
          <g opacity={1 - countFade}>
            <CodeText text="3" />
          </g>
          <g opacity={countFade}>
            <CodeText text="5" />
          </g>
        </g>
        <g transform={`translate(${countLeft + codeWidth("3")} 0)`}>
          <CodeText text=")" />
        </g>
      </g>

      <g opacity={opening} transform={enterTransform(sourceX, 390, opening)} fill={violet}>
        <g transform={`translate(${-codeWidth("star", 48) / 2} 0)`}>
          <CodeText text="star" size={48} />
        </g>
      </g>
      <g opacity={opening} transform={enterTransform(sourceX, sourceY, opening)}>
        <rect
          x={-sourceWidth / 2}
          y={-valueHeight / 2}
          width={sourceWidth}
          height={valueHeight}
          rx={24}
          fill={blue}
        />
        <g transform={`translate(${-codeWidth('"★"', 56) / 2} 20)`} fill={white}>
          <CodeText text={'"★"'} size={56} />
        </g>
      </g>

      <g opacity={valueAppear} transform={`translate(${valueX} ${valueY})`}>
        <rect
          x={-valueWidth / 2}
          y={-valueHeight / 2}
          width={valueWidth}
          height={valueHeight}
          rx={24}
          fill={blue}
        />
        <g
          transform={`translate(${-valueWidth / 2 + 40 - codeWidth('"', 56) / 2} 20)`}
          fill={white}
        >
          <CodeText text={'"'} size={56} />
        </g>
        <g transform={`translate(${valueWidth / 2 - 40 - codeWidth('"', 56) / 2} 20)`} fill={white}>
          <CodeText text={'"'} size={56} />
        </g>
      </g>
      <g opacity={label} transform={enterTransform(valueX, 660, label)} fill={violet}>
        <g transform={`translate(${-codeWidth("rating", 48) / 2} 0)`}>
          <CodeText text="rating" size={48} />
        </g>
      </g>

      {stars.map((index) => {
        if (index >= 3) {
          const appear = enter(2, 0.9 + (index - 3) * 0.15);
          return (
            <text
              key={index}
              transform={enterTransform(valueX + (index - 2) * starSpacing, valueY, appear)}
              opacity={appear}
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily="Noto Sans JP"
              fontSize={starSize}
              fill={white}
            >
              ★
            </text>
          );
        }

        const delay = 0.6 + index * 0.25;
        const travel = interpolate(at(0), [delay, delay + 0.6], [0, 1], {
          ...clamp,
          easing: Easing.inOut(Easing.cubic),
        });
        const targetX = valueX + (index - 1) * starSpacing;
        const position = flightPosition(targetX, travel);
        const x = position.x - starSpacing * expand * travel;
        // 写し全体が元の札の右端を抜けてから見せ、札の文字と重ねません。
        const visible = interpolate(
          position.x,
          [sourceX + sourceWidth / 2 + starSize / 2, sourceX + sourceWidth / 2 + starSize / 2 + 28],
          [0, 1],
          clamp,
        );

        return (
          <text
            key={index}
            x={x}
            y={position.y}
            opacity={visible}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily="Noto Sans JP"
            fontSize={starSize}
            fill={starColor}
          >
            ★
          </text>
        );
      })}

      {/* 枠は元の名札と札をまとめて囲み、縮小中も内側に余白を残します。 */}
      <g opacity={annotation} transform={enterTransform(sourceX, 445, annotation)}>
        <rect
          x={-150}
          y={-115}
          width={300}
          height={230}
          rx={28}
          fill="none"
          stroke={pink}
          strokeWidth={4}
        />
      </g>
    </svg>
  );
}
