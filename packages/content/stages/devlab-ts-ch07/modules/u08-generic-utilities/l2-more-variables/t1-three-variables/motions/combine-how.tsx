// 文と動きの対応 (左にコード、右に図)。コードの枠は [24,180,976,351] (fontSize 26、1 行 39px)。
// 0 「コードでは、題名の一覧は引数 titles です。」2 行目を明るくし、titles に青の下線。札 titles と青のチップ 2 つ (月の本・星の本)。
// 1 「冊数の一覧は、引数 counts です。」3 行目を明るくし、counts に青の下線。札 counts と青のチップ 2 つ (2・1)。
// 2 「題名の型を、型変数 T とします。」1・2 行目を明るくし、T に紫の下線。titles の札の右上に紫の T。
// 3 「冊数の型は、別の型変数 U とします。」1・3 行目を明るくし、U に紫の下線。counts の札の右上に紫の U。
// 4 「結果の型は、さらに別の型変数 V とします。」1・4 行目を明るくし、V に紫の下線。戻り値の札と、その右上に紫の V。
// 5 「関数 format が、T と U を受け取って V を返します。」4 行目を明るくし、format の型に紫の下線。
//   format の札に紫の T・U・V が並び、ピンクの輪で囲む。
// 6 「戻り値は、V の配列になります。」5 行目を明るくし、V[] に紫の下線。戻り値の札の紫の V が V[] に替わり、ピンクの輪で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: titles の札 [1044,150,832,150]、チップ [1068,216,200,66]・[1288,216,200,66]。
// 1: counts の札 [1044,330,832,150]、チップ [1068,396,200,66]・[1288,396,200,66]。
// 2: T [1792,163,60,38]。 3: U [1792,343,60,38]。
// 4: 戻り値の札 [1044,660,832,190]、V [1792,673,60,38]。
// 5: format の札 [1044,510,832,130]、T [1068,582,60,38]・U [1148,582,60,38]・V [1268,582,60,38]、輪 [1036,502,848,146]。
// 6: V[] [1762,673,90,38]、輪 [1036,652,848,206]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Canvas,
  Card,
  Chip,
  Mono,
  Tag,
  blue,
  cards,
  countList,
  ink,
  mute,
  pink,
  titleList,
  useMotionTime,
  violet,
} from "./combine-parts";

const lines = [
  "function combine<T, U, V>(",
  "  titles: readonly T[],",
  "  counts: readonly U[],",
  "  format: (title: T, count: U) => V,",
  "): V[] {",
  "  const result: V[] = [];",
  "  // 同じ番号の 2 つを format に渡して集める",
  "  return result;",
  "}",
];

export default function CombineHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.4, 1.2, 1.2, 1.2, 1.4, 2, 1.4]);
  const titles = progress(0);
  const counts = progress(1);
  const tagA = progress(2);
  const tagB = progress(3);
  const result = progress(4);
  const format = progress(5);
  const formatRight = progress(5, 0.8, 1.2);
  const ringFormat = progress(5, 1.0, 1.4);
  const array = progress(6);
  const ringResult = progress(6, 0.3, 0.7);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={180}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [0, 1] },
          { at: beats[3].start, lines: [0, 2] },
          { at: beats[4].start, lines: [0, 3] },
          { at: beats[5].start, lines: [3] },
          { at: beats[6].start, lines: [4] },
        ]}
        underlines={[
          { line: 1, text: "titles", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 2, text: "counts", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 0, text: "T", color: violet, from: beats[2].start, to: beats[3].start },
          { line: 1, text: "T", color: violet, from: beats[2].start, to: beats[3].start },
          { line: 0, text: "U", color: violet, from: beats[3].start, to: beats[4].start },
          { line: 2, text: "U", color: violet, from: beats[3].start, to: beats[4].start },
          { line: 0, text: "V", color: violet, from: beats[4].start, to: beats[5].start },
          { line: 3, text: "V", color: violet, from: beats[4].start, to: beats[5].start },
          {
            line: 3,
            text: "(title: T, count: U) => V",
            color: violet,
            from: beats[5].start,
            to: beats[6].start,
          },
          { line: 4, text: "V[]", color: violet, from: beats[6].start },
        ]}
      />
      <Card {...cards.titles} color={blue} title="titles" opacity={titles} />
      {titleList.map((text, i) => (
        <Chip key={text} x={1068 + 220 * i} y={cards.titles.y + 66} text={text} opacity={titles} />
      ))}
      <Card {...cards.counts} color={blue} title="counts" opacity={counts} />
      {countList.map((text, i) => (
        <Chip key={text} x={1068 + 220 * i} y={cards.counts.y + 66} text={text} opacity={counts} />
      ))}
      <Tag right={1852} y={cards.titles.y + 13} width={60} opacity={tagA}>
        T
      </Tag>
      <Tag right={1852} y={cards.counts.y + 13} width={60} opacity={tagB}>
        U
      </Tag>
      <Card {...cards.format} color={mute} title="format" titleColor={blue} opacity={format} />
      <Tag right={1128} y={cards.format.y + 72} width={60} opacity={format}>
        T
      </Tag>
      <Tag right={1208} y={cards.format.y + 72} width={60} opacity={format}>
        U
      </Tag>
      <Mono x={1238} y={cards.format.y + 91} size={28} fill={ink} opacity={formatRight}>
        →
      </Mono>
      <Tag right={1328} y={cards.format.y + 72} width={60} opacity={formatRight}>
        V
      </Tag>
      <rect
        x={1036}
        y={cards.format.y - 8}
        width={848}
        height={cards.format.height + 16}
        rx={30}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={ringFormat * (1 - array)}
      />
      <Card {...cards.result} color={ink} title="戻り値" opacity={result} glow={ringResult} />
      <Tag right={1852} y={cards.result.y + 13} width={60} opacity={result * (1 - array)}>
        V
      </Tag>
      <Tag right={1852} y={cards.result.y + 13} width={90} opacity={array}>
        V[]
      </Tag>
    </Canvas>
  );
}
