// 文と動きの対応 (左にコード、右に図)
// 0 「窓口のクラスは HoldNoticeDesk です。」1 行目を明るくする。図は枠だけ薄く出ている。
// 1 「窓口を作るときに、番号発行役を一つ作ります。」2 行目の new NoticeStamp() に青の下線。紫の箱 desk と青の箱 (serial 0) を出す。
// 2 「作った発行役は、stamp に入ります。」2 行目の stamp に青の下線。青の箱に札 stamp が付く。
// 3 「issue は、stamp に発行を任せます。」4 行目の this.stamp.nextCode() に青の下線。desk の見出しから stamp の箱へ紫の矢印。
// 4 「一回目の issue で、stamp の serial が 1 に進みます。」8 行目を明るくする。serial が 0 から 1。
// 5 「戻り値は R-01 です。」8 行目のまま。結果の欄に R-01。
// 6 「二回目も、同じ stamp に任せます。」9 行目を明るくする。青の箱をピンクの枠で強調。
// 7 「serial は 1 から 2 に進み、戻り値は R-02 です。」serial が 1 から 2。結果の欄に R-02。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,976,351]、1 行 39px)
// 0: desk の枠 [1044,150,832,410] (薄い)、結果の欄 [1045,590,420,254] (薄い)。
// 1: 枠は濃くなり、見出し desk [1080,185,100,44]、青の箱 [1360,260,300,210]、窓 [1380,340,260,100]。
// 2: 1 に札 stamp [1380,228,170,54]。
// 3: 2 に矢印 [1180,235,172,130]。
// 4: serial は 1。
// 5: 4 に札 R-01 [1191,661,128,72]、結果の欄は濃くなる。
// 6: 青の箱と札の強調枠 [1348,212,324,270]。
// 7: serial は 2。札 R-02 [1191,755,128,72] を追加。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blue, easeOut, grey, ink, pink, useMotionTime, violet } from "./notice-parts";

const white = "#FFFFFF";
const lines = [
  "class HoldNoticeDesk {",
  "  private readonly stamp = new NoticeStamp();",
  "  issue(): string {",
  "    return this.stamp.nextCode();",
  "  }",
  "}",
  "const desk = new HoldNoticeDesk();",
  "desk.issue();",
  "desk.issue();",
];

function Mono({
  x,
  y,
  fill = ink,
  size = 36,
  children,
}: {
  x: number;
  y: number;
  fill?: string;
  size?: number;
  children: React.ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontFamily="JetBrains Mono"
      fontSize={size}
      fontWeight={700}
      textAnchor="middle"
      dominantBaseline="central"
      style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
    >
      {children}
    </text>
  );
}

/** 中心を保ったまま 0.94 倍から等倍へ。 */
function pop(cx: number, cy: number, p: number) {
  const s = 0.94 + 0.06 * easeOut(p);
  return `translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`;
}

function Token({ value, y, p }: { value: string; y: number; p: number }) {
  return (
    <g opacity={Math.min(1, p * 3)} transform={pop(1255, y, p)}>
      <rect x={1191} y={y - 36} width={128} height={72} rx={16} fill={blue} />
      <Mono x={1255} y={y} fill={white} size={40}>
        {value}
      </Mono>
    </g>
  );
}

export default function DeskStampTrace({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.5, 0.9, 0.6, 0.9, 0.9, 0.6, 0.6, 1.4]);
  const boxIn = progress(1, 0.2, 0.6);
  const tagIn = progress(2, 0, 0.4);
  const arrowIn = progress(3, 0.2, 0.6);
  const serial = easeOut(progress(4, 0.1, 0.7)) + easeOut(progress(7, 0.1, 0.7));
  const first = progress(5, 0, 0.4);
  const second = progress(7, 0.8, 1.2);
  const focus = progress(6, 0.1, 0.5);
  const frame = 0.3 + 0.7 * boxIn;
  const results = 0.3 + 0.7 * first;
  const ulStart = (i: number) => beats[i].start;

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <CodePane
        x={24}
        y={300}
        width={976}
        fontSize={26}
        lines={lines}
        time={time}
        lit={[
          { at: ulStart(0), lines: [0] },
          { at: ulStart(1), lines: [1] },
          { at: ulStart(3), lines: [3] },
          { at: ulStart(4), lines: [7] },
          { at: ulStart(6), lines: [8] },
        ]}
        underlines={[
          { line: 1, text: "new NoticeStamp()", color: blue, from: ulStart(1), to: ulStart(2) },
          { line: 1, text: "stamp", color: blue, from: ulStart(2), to: ulStart(3) },
          { line: 3, text: "this.stamp.nextCode()", color: blue, from: ulStart(3), to: ulStart(4) },
        ]}
      />

      <g opacity={frame}>
        <rect
          x={1044}
          y={150}
          width={832}
          height={410}
          rx={24}
          fill="none"
          stroke={violet}
          strokeWidth={5}
        />
        <text
          x={1080}
          y={207}
          fontSize={44}
          fontFamily="JetBrains Mono"
          fontWeight={700}
          fill={violet}
        >
          desk
        </text>
      </g>

      <g opacity={boxIn} transform={pop(1510, 365, boxIn)}>
        <rect x={1360} y={260} width={300} height={210} rx={22} fill={blue} />
        <Mono x={1510} y={313} fill={white} size={32}>
          serial
        </Mono>
        <rect x={1380} y={340} width={260} height={100} rx={15} fill={white} />
        <clipPath id="serial-window">
          <rect x={1380} y={340} width={260} height={100} rx={15} />
        </clipPath>
        <g clipPath="url(#serial-window)">
          {[0, 1, 2].map((n) => (
            <g key={n} transform={`translate(0 ${100 * (n - serial)})`}>
              <Mono x={1510} y={390} size={64}>
                {n}
              </Mono>
            </g>
          ))}
        </g>
      </g>

      <g opacity={tagIn} transform={`rotate(-3 1465 255) ${pop(1465, 255, tagIn)}`}>
        <rect
          x={1380}
          y={228}
          width={170}
          height={54}
          rx={8}
          fill={white}
          stroke={blue}
          strokeWidth={4}
        />
        <Mono x={1465} y={255} fill={blue} size={32}>
          stamp
        </Mono>
      </g>

      <g opacity={arrowIn}>
        <path
          d="M1180 235 V365 H1350 M1337 355 L1351 365 L1337 375"
          fill="none"
          stroke={violet}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <rect
        x={1348}
        y={212}
        width={324}
        height={270}
        rx={30}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={focus}
      />

      <g opacity={results}>
        <rect
          x={1045}
          y={590}
          width={420}
          height={254}
          rx={22}
          fill={white}
          stroke={grey}
          strokeWidth={4}
        />
        <text x={1255} y={630} fontSize={32} textAnchor="middle" dominantBaseline="central">
          <tspan fontFamily="JetBrains Mono" fontWeight={700}>
            desk.issue()
          </tspan>
          {" の結果"}
        </text>
      </g>
      <Token value="R-01" y={697} p={first} />
      <Token value="R-02" y={791} p={second} />
    </svg>
  );
}
