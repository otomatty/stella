// 文と動きの対応 (左にコード、右に図)。用語の文 (型変数・型引数) は共通処理が画面を暗くして用語を重ねるため、
// 部品の beats に入らない。用語の文のあいだの動きは、前の文の終わりの時刻から始める (暗い間に済ませる)。
// 0 「コードでは、袋は関数 carry です。」2 行目を明るくする。図に袋の箱「carry」を出す。
// (用語「型変数」の文) 暗い間に、2 行目の最初の T に紫の下線を引き、図に札 (T と空の欄) を出す。
// 1 「引数の型にも、戻り値の型にも、同じ T を書きます。」2 行目の 2 つ目・3 つ目の T に紫の下線。
//   図に入口と出口の矢印、「item」「戻り値」の名前、紫の T の欄を出す。
// 2 「本を渡すと、T は Book になります。」6 行目を明るくし、book に青の下線。
//   青の「book」の札が入口から袋へ入り、札の欄と入口の T が青の Book に替わる。
// (用語「型引数」の文) 暗い間に、札の欄をピンクの枠で囲む。
// 3 「戻り値も Book になるので、title を読めます。」7 行目を明るくし、札の欄の枠は消える。
//   出口の T が青の Book に替わって、ピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,282,976,371]、1 行 45px)
// 0: 袋 [1250,420,300,240]、「carry」 [1300,540,200,50]。札 [1200,240,340,110]、T [1218,263,64,64]、
//    空の欄 [1356,263,150,64] は、用語の文のあとから見える。
// 1: 0 に入口の矢印 [1060,540,180,50]・出口の矢印 [1560,540,200,50]、「item」 [1100,490,100,36]、
//    「戻り値」 [1620,490,120,36]、T の欄 [1100,600,100,56]・[1610,600,100,56]。
// 2: 1 の札の欄と入口の欄が Book (青)。青の札は袋へ入って消える。札の欄の枠 [1340,247,182,96] は用語の文のあとから見える。
// 3: 札の欄の枠は消え、出口の欄が Book (青)、枠 [1596,586,128,84]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  appear,
  blue,
  Diagram,
  easeInOut,
  easeOut,
  HArrow,
  ink,
  lerp,
  midGrey,
  mono,
  monoStyle,
  pink,
  SvgChip,
  useBeatProgress,
  useSeconds,
  violet,
} from "./bag-parts";

const carryLines = [
  "type Book = { id: number; title: string };",
  "function carry<T>(item: T): T {",
  "  return item;",
  "}",
  'const book: Book = { id: 1, title: "星の庭" };',
  "const back = carry(book);",
  "console.log(back.title); // => 星の庭",
];

function Frame({
  x,
  y,
  width,
  height,
  opacity,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={18}
      fill="none"
      stroke={pink}
      strokeWidth={5}
      opacity={opacity}
    />
  );
}

export default function CarryTypeVariable({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats, [1.5, 2.6, 2.6, 2.4]);
  // 用語の文は beats に入らないので、前の文の終わりから数える。
  const since = (at: number, duration: number) => Math.min(1, Math.max(0, (time - at) / duration));
  const termTag = beats[0].end + 0.3;
  const termArg = beats[2].end + 0.3;
  const box = easeOut(progress(0, 0.2, 0.4));
  const tag = easeOut(since(termTag, 0.4));
  const arrows = progress(1, 0.4, 0.5);
  const labels = easeOut(progress(1, 0.6, 0.4));
  const tiles = easeOut(progress(1, 0.9, 0.4));
  const travel = easeInOut(progress(2, 0.2, 0.8));
  const tagFilled = easeOut(progress(2, 0.9, 0.3));
  const tagFrame = easeOut(since(termArg, 0.3)) * (1 - easeOut(progress(3, 0, 0.2)));
  const outFilled = easeOut(progress(3, 0.3, 0.3));
  const outFrame = easeOut(progress(3, 0.6, 0.3));

  const tileX = lerp(1050, 1240, travel);
  const tileOpacity = travel > 0 ? 1 - Math.max(0, (travel - 0.85) / 0.15) : 0;
  const lit = [
    { at: beats[0].start, lines: [1] },
    { at: beats[2].start, lines: [5] },
    { at: beats[3].start, lines: [6] },
  ];

  return (
    <Diagram>
      <CodePane
        lines={carryLines}
        x={24}
        y={282}
        width={976}
        fontSize={30}
        time={time}
        lit={lit}
        underlines={[
          { line: 1, text: "T", nth: 1, color: violet, from: termTag },
          { line: 1, text: "T", nth: 2, color: violet, from: beats[1].start },
          { line: 1, text: "T", nth: 3, color: violet, from: beats[1].start },
          { line: 5, text: "book", color: blue, from: beats[2].start },
        ]}
      />
      <g opacity={box} transform={appear(1400, 540, box)}>
        <path
          d="M1330 420 C1330 372 1470 372 1470 420"
          fill="none"
          stroke={ink}
          strokeWidth={10}
          strokeLinecap="round"
        />
        <rect
          x={1250}
          y={420}
          width={300}
          height={240}
          rx={30}
          fill="#F1F1F4"
          stroke={midGrey}
          strokeWidth={6}
        />
        <text
          x={1400}
          y={565}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          fontWeight={700}
          fontSize={48}
          style={monoStyle}
        >
          carry
        </text>
      </g>
      <g opacity={tag} transform={appear(1370, 295, tag)}>
        <rect
          x={1200}
          y={240}
          width={340}
          height={110}
          rx={22}
          fill="#fff"
          stroke={violet}
          strokeWidth={6}
        />
        <SvgChip x={1218} y={263} width={64} label="T" color={violet} fontSize={44} />
        <text
          x={1318}
          y={295}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          fontWeight={700}
          fontSize={44}
          style={monoStyle}
        >
          =
        </text>
        <rect
          x={1356}
          y={263}
          width={150}
          height={64}
          rx={16}
          fill="none"
          stroke={midGrey}
          strokeWidth={4}
          strokeDasharray="10 8"
          opacity={1 - tagFilled}
        />
        <SvgChip x={1356} y={263} width={150} label="Book" color={blue} opacity={tagFilled} />
      </g>
      <HArrow x1={1060} x2={1240} y={565} draw={arrows} />
      <HArrow x1={1560} x2={1760} y={565} draw={arrows} />
      <g opacity={labels} fontSize={34} textAnchor="middle">
        <text x={1150} y={515} fontFamily={mono} fontWeight={700} style={monoStyle}>
          item
        </text>
        <text x={1660} y={515}>
          戻り値
        </text>
      </g>
      <g opacity={tiles}>
        <SvgChip
          x={1100}
          y={600}
          width={100}
          height={56}
          label="T"
          color={violet}
          opacity={1 - tagFilled}
        />
        <SvgChip
          x={1610}
          y={600}
          width={100}
          height={56}
          label="T"
          color={violet}
          opacity={1 - outFilled}
        />
      </g>
      <SvgChip
        x={1100}
        y={600}
        width={100}
        height={56}
        label="Book"
        color={blue}
        fontSize={34}
        opacity={tagFilled}
      />
      <SvgChip
        x={1610}
        y={600}
        width={100}
        height={56}
        label="Book"
        color={blue}
        fontSize={34}
        opacity={outFilled}
      />
      <SvgChip
        x={tileX}
        y={537}
        width={130}
        height={56}
        label="book"
        color={blue}
        fontSize={32}
        opacity={tileOpacity}
      />
      <Frame x={1340} y={247} width={182} height={96} opacity={tagFrame} />
      <Frame x={1596} y={586} width={128} height={84} opacity={outFrame} />
    </Diagram>
  );
}
