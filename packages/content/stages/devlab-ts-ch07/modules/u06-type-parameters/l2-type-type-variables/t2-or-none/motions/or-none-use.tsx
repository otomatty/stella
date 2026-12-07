// 文と動きの対応 (左にコード、右に図)
// 0 「この型を、ページ数の引数 pages に使います。」2 行目を明るくし、number に青の下線。
//   図に関数の箱「pagesOr」、pages の矢印と、青の number と灰色の「| null」の欄が出る。
// 1 「null のときの代わりの数は、引数 fallback です。」3 行目を明るくし、number に青の下線。
//   図に fallback の矢印と、青の number の欄が出る。
// 2 「この書き方は、左が null のとき、右の fallback を返します。」4 行目を明るくし、?? にピンクの下線。
//   箱の中に「pages」「?? fallback」が出て、ピンクの枠で囲む。
// 3 「ページ数が分かる本は、320 がそのまま返ります。」6 行目を明るくする。札「320」「100」が箱へ入り、
//   下の矢印と札「320」が出る。
// 4 「分からない本は、null を渡すと、100 が返ります。」7 行目を明るくする。灰色の札「null」と札「100」が箱へ入り、
//   下の札が「100」に替わってピンクの枠で囲む。箱の中の枠は消える。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,300,976,315]、1 行 45px)
// 0: 箱 [1480,450,300,330]、pages [1075,425,120,34]、矢印 [1075,480,390,30]、number [1075,535,140,56]、「| null」 [1225,535,150,56]。
// 1: 0 に fallback [1075,615,150,34]、矢印 [1075,670,390,30]、number [1075,725,140,56]。
// 2: 1 に枠 [1500,565,260,125]。
// 3: 2 に下の矢印 [1612,780,36,72]、札「320」 [1575,870,110,56]。札の動きは箱の手前 [1075,467,110,56]〜[1360,467,110,56]。
// 4: 3 の下の札が「100」でピンクの枠 [1560,855,140,86]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  Diagram,
  easeInOut,
  easeOut,
  Frame,
  HArrow,
  ink,
  lerp,
  midGrey,
  MonoText,
  mono,
  monoStyle,
  nullGrey,
  pink,
  SvgChip,
  useBeatProgress,
  useSeconds,
  VArrow,
} from "./or-none-parts";

const useLines = [
  "type OrNone<T> = T | null;",
  "function pagesOr(pages: OrNone<number>,",
  "  fallback: number): number {",
  "  return pages ?? fallback;",
  "}",
  "console.log(pagesOr(320, 100)); // => 320",
  "console.log(pagesOr(null, 100)); // => 100",
];

/** 値の札。白地に黒の枠。null だけ灰色。 */
function ValueTile({
  x,
  y,
  label,
  opacity,
  isNull = false,
}: {
  x: number;
  y: number;
  label: string;
  opacity: number;
  isNull?: boolean;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={110}
        height={56}
        rx={14}
        fill={isNull ? nullGrey : "#fff"}
        stroke={isNull ? nullGrey : ink}
        strokeWidth={5}
      />
      <text
        x={x + 55}
        y={y + 28}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={mono}
        fontWeight={700}
        fontSize={36}
        fill={isNull ? "#fff" : ink}
        style={monoStyle}
      >
        {label}
      </text>
    </g>
  );
}

export default function OrNoneUse({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats, [2.4, 2.4, 3.0, 2.6, 2.8]);
  const box = easeOut(progress(0, 0.2, 0.4));
  const arrowPages = easeOut(progress(0, 0.5, 0.5));
  const pagesChips = easeOut(progress(0, 0.9, 0.4));
  const arrowFallback = easeOut(progress(1, 0.2, 0.5));
  const fallbackChips = easeOut(progress(1, 0.7, 0.4));
  const inner = easeOut(progress(2, 0.3, 0.4));
  const innerFrame = easeOut(progress(2, 0.8, 0.3)) * (1 - easeOut(progress(3, 0, 0.3)));
  const travelA = easeInOut(progress(3, 0.2, 0.8));
  const outArrowA = progress(3, 1.0, 0.4);
  const outA = easeOut(progress(3, 1.3, 0.4));
  const travelB = easeInOut(progress(4, 0.2, 0.8));
  const outSwap = easeOut(progress(4, 1.0, 0.4));
  const outFrame = easeOut(progress(4, 1.4, 0.3));

  const tileX = (travel: number) => lerp(1075, 1360, travel);
  const tileOpacity = (travel: number) => (travel > 0 ? 1 - Math.max(0, (travel - 0.9) / 0.1) : 0);

  return (
    <Diagram>
      <CodePane
        lines={useLines}
        x={24}
        y={300}
        width={976}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [5] },
          { at: beats[4].start, lines: [6] },
        ]}
        underlines={[
          { line: 1, text: "number", color: blue, from: beats[0].start },
          { line: 2, text: "number", color: blue, from: beats[1].start },
          { line: 3, text: "??", color: pink, from: beats[2].start },
        ]}
      />
      <g opacity={box}>
        <rect
          x={1480}
          y={450}
          width={300}
          height={330}
          rx={30}
          fill="#F1F1F4"
          stroke={midGrey}
          strokeWidth={6}
        />
        <text
          x={1630}
          y={505}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          fontWeight={700}
          fontSize={38}
          style={monoStyle}
        >
          pagesOr
        </text>
      </g>
      <g opacity={inner}>
        <MonoText x={1520} y={605} text="pages" fontSize={34} />
        <MonoText x={1520} y={655} text="?? fallback" fontSize={34} />
      </g>
      <Frame x={1500} y={565} width={260} height={125} opacity={innerFrame} />

      <g opacity={arrowPages}>
        <MonoText x={1075} y={440} text="pages" fontSize={34} />
      </g>
      <HArrow x1={1075} x2={1465} y={495} draw={arrowPages} />
      <SvgChip
        x={1075}
        y={535}
        width={140}
        height={56}
        label="number"
        color={blue}
        fontSize={34}
        opacity={pagesChips}
      />
      <SvgChip
        x={1225}
        y={535}
        width={150}
        height={56}
        label="| null"
        color={nullGrey}
        fontSize={34}
        opacity={pagesChips}
      />

      <g opacity={arrowFallback}>
        <MonoText x={1075} y={630} text="fallback" fontSize={34} />
      </g>
      <HArrow x1={1075} x2={1465} y={685} draw={arrowFallback} />
      <SvgChip
        x={1075}
        y={725}
        width={140}
        height={56}
        label="number"
        color={blue}
        fontSize={34}
        opacity={fallbackChips}
      />

      <ValueTile x={tileX(travelA)} y={467} label="320" opacity={tileOpacity(travelA)} />
      <ValueTile x={tileX(travelA)} y={657} label="100" opacity={tileOpacity(travelA)} />
      <ValueTile x={tileX(travelB)} y={467} label="null" isNull opacity={tileOpacity(travelB)} />
      <ValueTile x={tileX(travelB)} y={657} label="100" opacity={tileOpacity(travelB)} />

      <VArrow x={1630} y1={780} y2={852} draw={outArrowA} />
      <ValueTile x={1575} y={870} label="320" opacity={outA * (1 - outSwap)} />
      <ValueTile x={1575} y={870} label="100" opacity={outSwap} />
      <Frame x={1560} y={855} width={140} height={86} opacity={outFrame} />
    </Diagram>
  );
}
