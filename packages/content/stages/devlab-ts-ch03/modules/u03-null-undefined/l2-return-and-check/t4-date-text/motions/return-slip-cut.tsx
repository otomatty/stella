// 0: toISOString の見出しと返却票の紙を出し、白い印字欄24マスを左から並べる。
// 1: テープの上に、両端を下へ折ったピンクの線と「24文字」を出す。
// 2: 線と文字数を消し、位置0〜23を左から出して、0をピンクの丸で囲む。
// 3: 0〜9を左から青地・白文字にし、10を囲んで「含まない」と slice(0, 10) を出す。
// 4: 9と10の間をはさみと実線で上から切り、右の紙・10〜23・番号を一緒に右下へ消す。
// 5: 見出しに slice(0, 10) を足し、左の紙と10マスを中央へ寄せて「年」「月」「日」を出す。
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

const blue = "#2563EB";
const grey = "#DDDDE2";
const ink = "#0E0E10";
const white = "#FFFFFF";
const pink = "#E62F9A";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const enterTransform = (x: number, y: number, amount: number) =>
  `translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`;

const cells = Array.from("2026-11-30T00:00:00.000Z", (character, position) => ({
  character,
  position,
}));
const cellWidth = 72;
const cellGap = 2;
const cellPitch = cellWidth + cellGap;
const tapeWidth = cells.length * cellPitch - cellGap;
const tapeLeft = (1920 - tapeWidth) / 2;
const cellX = (position: number) => tapeLeft + cellWidth / 2 + position * cellPitch;
const cutX = tapeLeft + 10 * cellPitch - cellGap / 2;
const dateWidth = 10 * cellPitch - cellGap;
const dateShift = (1920 - dateWidth) / 2 - tapeLeft;
const paperTop = 360;
const paperBottom = 552;
const paperLeft = tapeLeft - 20;
const paperRight = tapeLeft + tapeWidth + 20;
const numberY = paperBottom + 52;
// マスの上72px・下24px・左右20px。ぎざぎざは余白の外へ6px出します。
const leftEdge = Array.from({ length: 16 }, (_, index) => {
  const step = index + 1;
  return `L${paperLeft - (step % 2) * 6} ${paperBottom - (step * (paperBottom - paperTop)) / 16}`;
}).join(" ");
const rightEdge = Array.from({ length: 16 }, (_, index) => {
  const step = index + 1;
  return `L${paperRight + (step % 2) * 6} ${paperTop + (step * (paperBottom - paperTop)) / 16}`;
}).join(" ");
const rightPaper = `M${cutX} ${paperTop} H${paperRight} ${rightEdge} H${cutX} Z`;
const dateParts = [
  { label: "年", first: 0, last: 3 },
  { label: "月", first: 5, last: 6 },
  { label: "日", first: 8, last: 9 },
] as const;

function TapeCell({ character, selected }: { character: string; selected: boolean }) {
  return (
    <g>
      <rect
        x={-cellWidth / 2}
        y={-48}
        width={cellWidth}
        height={96}
        rx={8}
        fill={selected ? blue : white}
      />
      {/* 1字×40px×0.6=24px。72pxの面に左右24pxの余白を確保します。 */}
      <text
        y={14}
        textAnchor="middle"
        fontFamily="JetBrains Mono"
        fontSize={40}
        style={monoStyle}
        fill={selected ? white : ink}
      >
        {character}
      </text>
    </g>
  );
}

function Scissors() {
  return (
    <g>
      {/* 細い三角形の刃2枚と、白い穴を重ねた持ち手。先端が切れ目を追います。 */}
      <path d="M-20 -62 L-7 -65 L4 0 Z M7 -65 L20 -62 L-4 0 Z" fill={ink} />
      <circle cx={-20} cy={-76} r={17} fill={ink} />
      <circle cx={20} cy={-76} r={17} fill={ink} />
      <circle cx={-20} cy={-76} r={9} fill={white} />
      <circle cx={20} cy={-76} r={9} fill={white} />
    </g>
  );
}

export default function ReturnSlipCut({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = beatElapsed(beats, frame, fps);
  // 24マスの最後の登場も、短い文では次の文の開始までに終わらせます。
  const pace = (index: number) => {
    const beat = beats[index];
    if (!beat) return 1;
    const next = beats[index + 1]?.start ?? beat.end;
    return Math.min(1, Math.max(0.001, Math.min(beat.end, next) - beat.start) / 2.2);
  };
  const progress = (index: number, start: number, end: number) =>
    interpolate(at(index), [start * pace(index), end * pace(index)], [0, 1], clamp);
  const enter = (index: number, delay = 0) => {
    const elapsed = at(index) / pace(index) - delay;
    if (elapsed < 0) return 0;
    if (elapsed >= 0.6) return 1;
    return Math.min(
      1,
      spring({
        frame: elapsed * fps,
        fps,
        config: { damping: 24, overshootClamping: true },
      }),
    );
  };

  const heading = enter(0);
  const oldHeading = heading * (1 - progress(5, 0, 0.2));
  const slicedHeading = enter(5, 0.25);
  const paper = enter(0);
  const count = enter(1) * (1 - progress(2, 0, 0.15));
  const clearNotes = 1 - progress(5, 0, 0.2);
  const zeroRing = enter(2, 0.2) * clearNotes;
  const excluded = enter(3) * clearNotes;
  const slice = enter(3, 0.2) * clearNotes;
  const cutting = progress(4, 0.25, 0.85);
  const cutEnter = enter(4);
  const scissors = cutEnter * (1 - progress(4, 0.85, 1.05));
  const discard = progress(4, 1.1, 1.9);
  const center = progress(5, 0.25, 1.05);
  const labels = enter(5, 1.1);
  // 切断時は9と10の間。中央へ寄せる間に、残った紙の右余白も20pxへ広げます。
  const datePaperRight = cutX + (20 - cellGap / 2) * center;
  const leftPaper = `M${paperLeft} ${paperTop} H${datePaperRight} V${paperBottom} H${paperLeft} ${leftEdge} Z`;

  // 紙・印字欄・番号を同じ親グループに置き、切れ端として一緒に動かします。
  const renderCells = (start: number, end: number) =>
    cells.slice(start, end).map(({ character, position }) => {
      const arrival = enter(0, 0.65 + position * 0.035);
      const indexArrival = enter(2, 0.2 + position * 0.05);
      const selected = position < 10 && at(3) >= position * 0.08 * pace(3);
      return (
        <g key={position} transform={`translate(${cellX(position)} 0)`}>
          <g opacity={arrival} transform={enterTransform(0, 480, arrival)}>
            <TapeCell character={character} selected={selected} />
          </g>
          {/* 枠の外端は中心から24px。紙の下端から28px空けます。 */}
          <g opacity={indexArrival} transform={enterTransform(0, numberY, indexArrival)}>
            <text
              y={9}
              textAnchor="middle"
              fontFamily="JetBrains Mono"
              fontSize={26}
              style={monoStyle}
            >
              {position}
            </text>
          </g>
          {position === 0 && (
            <g opacity={zeroRing} transform={enterTransform(0, numberY, zeroRing)}>
              <circle r={22} fill="none" stroke={pink} strokeWidth={4} />
            </g>
          )}
          {position === 10 && (
            <g opacity={excluded} transform={enterTransform(0, numberY, excluded)}>
              <rect
                x={-29}
                y={-22}
                width={58}
                height={44}
                rx={10}
                fill="none"
                stroke={pink}
                strokeWidth={4}
              />
            </g>
          )}
        </g>
      );
    });

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <g opacity={oldHeading} transform={enterTransform(960, 160, heading)}>
        <text textAnchor="middle" fontFamily="JetBrains Mono" fontSize={40} style={monoStyle}>
          returnedAt.toISOString()
        </text>
      </g>
      <g opacity={slicedHeading} transform={enterTransform(960, 160, slicedHeading)}>
        <text textAnchor="middle" fontFamily="JetBrains Mono" fontSize={40} style={monoStyle}>
          returnedAt.toISOString().slice(0, 10)
        </text>
      </g>

      {/* マスの全幅1774px、左右73px。文字数の線は見出しと紙の間に置きます。 */}
      <g opacity={count} transform={`${enterTransform(960, 300, count)} translate(-960 -300)`}>
        <text x={960} y={270} textAnchor="middle" fontSize={36}>
          24文字
        </text>
        <path
          d={`M${tapeLeft} 340 V315 H${tapeLeft + tapeWidth} V340`}
          fill="none"
          stroke={pink}
          strokeWidth={6}
          strokeLinejoin="round"
        />
      </g>

      <g transform={`translate(${dateShift * center} 0)`}>
        <g opacity={paper} transform={`${enterTransform(960, 480, paper)} translate(-960 -480)`}>
          <path d={leftPaper} fill={grey} />
          {/* 32pxの文字を上余白の中央へ。文字の下端408pxから欄まで24px空けます。 */}
          <text x={paperLeft + 24} y={392} dominantBaseline="central" fontSize={32}>
            返却票
          </text>
        </g>
        {renderCells(0, 10)}
      </g>
      {/* ぎざぎざの先端は移動後もx=1875。紙・マス・番号を一緒に動かします。 */}
      <g opacity={1 - discard} transform={`translate(${2 * discard} ${96 * discard})`}>
        <g opacity={paper} transform={`${enterTransform(960, 480, paper)} translate(-960 -480)`}>
          <path d={rightPaper} fill={grey} />
        </g>
        {renderCells(10, 24)}
      </g>

      {/* 「含まない」も切れ端と同じdiscardで消し、文字だけを残しません。 */}
      <g
        opacity={excluded * (1 - discard)}
        transform={enterTransform(cellX(10), numberY + 84, excluded)}
      >
        <text textAnchor="middle" fontSize={30}>
          含まない
        </text>
      </g>
      <g opacity={slice} transform={enterTransform(960, 760, slice)}>
        <text textAnchor="middle" fontFamily="JetBrains Mono" fontSize={40} style={monoStyle}>
          slice(0, 10)
        </text>
      </g>

      {/* 切れ目は上から下へ。切り終わったあとで、右側を画面内の右下へ送ります。 */}
      <g opacity={cutEnter * clearNotes} transform={enterTransform(cutX, paperTop, cutEnter)}>
        <path
          d={`M0 0 V${(paperBottom - paperTop) * cutting}`}
          fill="none"
          stroke={pink}
          strokeWidth={6}
        />
      </g>
      <g
        opacity={scissors}
        transform={enterTransform(cutX, paperTop + (paperBottom - paperTop) * cutting, cutEnter)}
      >
        <Scissors />
      </g>

      {dateParts.map(({ label, first, last }) => (
        <g
          key={label}
          opacity={labels}
          transform={enterTransform(cellX((first + last) / 2) + dateShift, numberY + 84, labels)}
        >
          <text textAnchor="middle" fontSize={40}>
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}
