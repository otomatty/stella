// 文と動きの対応 (左にコード、右に図)。コードは 26px。
// 0 「コードでは、関数は headOf で、一覧は引数 items です。」2 行目を明るくする。
//   図に「items」の欄 (空の 3 マス)・箱「headOf」・「戻り値」の欄 (空) と矢印 2 本を出す。
// 1 「一覧の要素の型を、型変数 T にします。」2 行目の readonly T[] の T に紫の下線。
//   図に札 (T と空の欄) が出て、items の 3 マスが紫の T になる。
// 2 「一覧に要素がないと、先頭を読んでも undefined になります。」3 行目を明るくする。
//   items の 3 マスが薄くなって「要素なし」と出て、戻り値の欄に灰色の undefined が出る。
// 3 「そこで、戻り値の型は、T に undefined を足した型にします。」2 行目の T | undefined に紫の下線。
//   items の 3 マスが戻り、戻り値の欄に紫の T と「|」が足される。
// 4 「本の一覧 books を渡すと、T は Book になります。」6 行目を明るくし、books に青の下線。
//   青の「books」の札が items へ入り、3 マス・札の欄・戻り値の T が青の Book に替わる。
// 5 「戻り値の型は、Book か undefined になります。」戻り値の欄をピンクの枠で囲む。6 行目は明るいまま。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,330,976,277]、1 行 39px)
// 0: 「items」 [1050,420,130,40]、items の欄 [1180,385,440,110]、箱 [1250,580,300,80]、戻り値の欄 [1180,740,440,100]、
//    矢印 [1380,505,40,67]・[1380,668,40,64]。
// 1: 0 に札 [1190,210,420,110]、T の欄 [1208,233,64,64]、空の欄 [1340,233,250,64]。マス [1200,405,110,70]・[1345,405,110,70]・[1490,405,110,70]。
// 2: マスが薄い。「要素なし」 [1310,418,180,44]。undefined [1370,757,230,66]。
// 3: マスが戻る。戻り値の欄に T [1200,757,110,66] と「|」。
// 4: 札の欄・マス・戻り値の T が Book (青)。青の books は items に入って消える。
// 5: 戻り値の欄の枠 [1170,730,460,120]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  appear,
  blue,
  Diagram,
  easeInOut,
  easeOut,
  japanese,
  lerp,
  midGrey,
  SvgCard,
  SvgChip,
  SvgFrame,
  SvgText,
  unknownGrey,
  useBeatProgress,
  useSeconds,
  VArrow,
  violet,
} from "./list-parts";

const lines = [
  "type Book = { id: number; title: string };",
  "function headOf<T>(items: readonly T[]): T | undefined {",
  "  return items[0];",
  "}",
  'const books: Book[] = [{ id: 1, title: "星の庭" }];',
  "const firstBook = headOf(books);",
];

const slotX = [1200, 1345, 1490];

export default function HeadOfSyntax({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats, [2.6, 2.4, 2.6, 2.4, 2.8, 2.4]);
  const struct = easeOut(progress(0, 0.2, 0.6));
  const arrows = progress(0, 0.6, 0.5);
  const tag = easeOut(progress(1, 0, 0.4));
  const slotsT = easeOut(progress(1, 0.5, 0.4));
  const emptied = easeOut(progress(2, 0, 0.4)) * (1 - easeOut(progress(3, 0, 0.3)));
  const undef = easeOut(progress(2, 0.5, 0.4));
  const outT = easeOut(progress(3, 0.4, 0.4));
  const travel = easeInOut(progress(4, 0.2, 0.8));
  const filled = easeOut(progress(4, 1.0, 0.3));
  const outFilled = easeOut(progress(4, 1.3, 0.3));
  const frame = easeOut(progress(5, 0.2, 0.4));

  const chipX = lerp(1030, 1300, travel);
  const chipY = lerp(330, 412, travel);
  const chipOpacity = travel > 0 ? 1 - Math.max(0, (travel - 0.85) / 0.15) : 0;
  const slotsOpacity = (1 - emptied) * slotsT;

  return (
    <Diagram>
      <CodePane
        lines={lines}
        x={24}
        y={330}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [1] },
          { at: beats[4].start, lines: [5] },
        ]}
        underlines={[
          { line: 1, text: "T", nth: 2, color: violet, from: beats[1].start },
          { line: 1, text: "T | undefined", color: violet, from: beats[3].start },
          { line: 5, text: "books", color: blue, from: beats[4].start },
        ]}
      />
      <g opacity={tag} transform={appear(1400, 265, tag)}>
        <SvgCard x={1190} y={210} width={420} height={110} stroke={violet} />
        <SvgChip x={1208} y={233} width={64} label="T" color={violet} fontSize={44} />
        <SvgText x={1300} y={265} fontSize={44}>
          =
        </SvgText>
        <rect
          x={1340}
          y={233}
          width={250}
          height={64}
          rx={16}
          fill="none"
          stroke={midGrey}
          strokeWidth={4}
          strokeDasharray="10 8"
          opacity={1 - filled}
        />
        <SvgChip x={1340} y={233} width={250} label="Book" color={blue} opacity={filled} />
      </g>
      <g opacity={struct} transform={appear(1400, 440, struct)}>
        <SvgText x={1050} y={440} fontSize={34} anchor="start">
          items
        </SvgText>
        <SvgCard x={1180} y={385} width={440} height={110} dashed />
      </g>
      <g opacity={struct} transform={appear(1400, 620, struct)}>
        <rect
          x={1250}
          y={580}
          width={300}
          height={80}
          rx={20}
          fill="#F1F1F4"
          stroke={midGrey}
          strokeWidth={6}
        />
        <SvgText x={1400} y={620} fontSize={40}>
          headOf
        </SvgText>
      </g>
      <g opacity={struct} transform={appear(1400, 790, struct)}>
        <SvgText x={1050} y={790} fontSize={34} family={japanese} anchor="start">
          戻り値
        </SvgText>
        <SvgCard x={1180} y={740} width={440} height={100} dashed opacity={1 - undef} />
        <SvgCard x={1180} y={740} width={440} height={100} opacity={undef} />
      </g>
      <VArrow x={1400} y1={505} y2={572} draw={arrows} />
      <VArrow x={1400} y1={668} y2={732} draw={arrows} />
      {slotX.map((x) => (
        <g key={x} opacity={slotsOpacity}>
          <SvgChip
            x={x}
            y={405}
            width={110}
            height={70}
            label="T"
            color={violet}
            opacity={1 - filled}
            fontSize={36}
          />
          <SvgChip
            x={x}
            y={405}
            width={110}
            height={70}
            label="Book"
            color={blue}
            opacity={filled}
            fontSize={30}
          />
        </g>
      ))}
      <SvgText
        x={1400}
        y={440}
        fontSize={44}
        family={japanese}
        color={unknownGrey}
        opacity={emptied}
      >
        要素なし
      </SvgText>
      <SvgChip
        x={1370}
        y={757}
        width={230}
        label="undefined"
        color={unknownGrey}
        fontSize={32}
        opacity={undef}
      />
      <SvgText x={1340} y={790} fontSize={40} opacity={outT}>
        |
      </SvgText>
      <SvgChip
        x={1200}
        y={757}
        width={110}
        label="T"
        color={violet}
        fontSize={36}
        opacity={outT * (1 - outFilled)}
      />
      <SvgChip
        x={1200}
        y={757}
        width={110}
        label="Book"
        color={blue}
        fontSize={30}
        opacity={outFilled}
      />
      <SvgChip
        x={chipX}
        y={chipY}
        width={130}
        height={56}
        label="books"
        color={blue}
        fontSize={30}
        opacity={chipOpacity}
      />
      <SvgFrame x={1170} y={730} width={460} height={120} opacity={frame} />
    </Diagram>
  );
}
