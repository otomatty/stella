import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const violet = "#8330C7";
const ink = "#0E0E10";
const pink = "#E62F9A";
const white = "#FFFFFF";
const mono = "JetBrains Mono";
// 等幅の text すべてに付け、合字で記号が変わらないようにします。
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const appear = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount}) translate(${-x} ${-y})`;

const cardWidth = 720;
const cardHeight = 380;
const leftX = 150;
const rightX = 1050;
const cardY = 180;

// 1文字28.8pxの等幅48px。かなと漢字は48px幅で数え、板の右に24px以上を残します。
function Row({
  y,
  property,
  value,
  color,
}: {
  y: number;
  property: string;
  value: string;
  color: string;
}) {
  const label = `${property}:`;
  return (
    <g>
      <rect x={30} y={y} width={cardWidth - 60} height={110} rx={16} fill={white} />
      <text
        x={60}
        y={y + 55}
        dominantBaseline="central"
        fontFamily={`${mono}, Noto Sans JP`}
        style={monoStyle}
        fontSize={48}
        fill={ink}
        xmlSpace="preserve"
      >
        <tspan textLength={label.length * 28.8} lengthAdjust="spacingAndGlyphs">
          {label}
        </tspan>
        <tspan x={60 + (label.length + 1) * 28.8} fill={color}>
          {value}
        </tspan>
      </text>
    </g>
  );
}

function ResultCard({ found }: { found: boolean }) {
  const color = found ? blue : violet;
  return (
    <g>
      <rect width={cardWidth} height={cardHeight} rx={28} fill={color} />
      <text x={60} y={62} fontSize={44} fill={white}>
        {found ? "見つかった結果" : "見つからない結果"}
      </text>
      <Row y={100} property="found" value={found ? "true" : "false"} color={color} />
      <Row
        y={230}
        property={found ? "shelf" : "reason"}
        value={found ? '"C-2"' : '"返却待ちです"'}
        color={color}
      />
    </g>
  );
}

// 板の外側6pxに、線幅4pxの枠。消えるときは不透明度だけを下げます。
function Frame({ x, y, show, hide = 0 }: { x: number; y: number; show: number; hide?: number }) {
  return (
    <g opacity={show * (1 - hide)} transform={appear(x + cardWidth / 2, y + 55, show)}>
      <rect
        x={x + 24}
        y={y - 6}
        width={cardWidth - 48}
        height={122}
        rx={22}
        fill="none"
        stroke={pink}
        strokeWidth={4}
      />
    </g>
  );
}

// カードの下の札。found の値と、その形で読める項目を並べます。
function Chip({
  x,
  value,
  property,
  color,
  amount,
}: {
  x: number;
  value: string;
  property: string;
  color: string;
  amount: number;
}) {
  const center = x + cardWidth / 2;
  return (
    <g opacity={amount} transform={appear(center, 700, amount)}>
      <rect x={x + 60} y={640} width={cardWidth - 120} height={120} rx={24} fill={color} />
      <text x={center} y={720} textAnchor="middle" fontSize={52} fill={white}>
        <tspan fontFamily={mono} style={monoStyle}>
          {value}
        </tspan>
        <tspan> なら </tspan>
        <tspan fontFamily={mono} style={monoStyle}>
          {property}
        </tspan>
      </text>
    </g>
  );
}

// 通常の文だけを数えます。
// 0: 左に「見つかった結果」(found: true・shelf: "C-2") のカードを出す。
// 1: shelf の行を枠で囲む。
// 2: 右に「見つからない結果」(found: false・reason: "返却待ちです") を出し、枠を reason に移す。
// 3: 枠を外し、両方の found の行を囲む。
// 4: カードの下に「true なら shelf」「false なら reason」の札を出す。
export default function ShelfSearchCards({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  const pace = (index: number) => {
    const beat = beats[index];
    return beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 2.2) : 1;
  };
  const fade = (index: number, start: number, end: number) =>
    Math.min(1, Math.max(0, (at(index) - start * pace(index)) / ((end - start) * pace(index))));
  const enter = (index: number, delay = 0) =>
    at(index) < delay * pace(index)
      ? 0
      : Math.min(
          1,
          spring({
            frame: (at(index) - delay * pace(index)) * fps,
            fps,
            config: { damping: 24, overshootClamping: true },
          }),
        );

  const left = enter(0);
  const shelfFrame = enter(1);
  const right = enter(2);
  const shelfOff = fade(2, 0, 0.3);
  const reasonFrame = enter(2, 0.5);
  const reasonOff = fade(3, 0, 0.3);
  const foundFrame = enter(3, 0.3);
  const trueChip = enter(4);
  const falseChip = enter(4, 0.5);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {/* y=960 以降は字幕用。札の下端は y=760 です。 */}
      <g opacity={left} transform={appear(leftX + cardWidth / 2, cardY + cardHeight / 2, left)}>
        <g transform={`translate(${leftX} ${cardY})`}>
          <ResultCard found />
        </g>
      </g>
      <g opacity={right} transform={appear(rightX + cardWidth / 2, cardY + cardHeight / 2, right)}>
        <g transform={`translate(${rightX} ${cardY})`}>
          <ResultCard found={false} />
        </g>
      </g>

      <Frame x={leftX} y={cardY + 230} show={shelfFrame} hide={shelfOff} />
      <Frame x={rightX} y={cardY + 230} show={reasonFrame} hide={reasonOff} />
      <Frame x={leftX} y={cardY + 100} show={foundFrame} />
      <Frame x={rightX} y={cardY + 100} show={foundFrame} />

      <Chip x={leftX} value="true" property="shelf" color={blue} amount={trueChip} />
      <Chip x={rightX} value="false" property="reason" color={violet} amount={falseChip} />
    </svg>
  );
}
