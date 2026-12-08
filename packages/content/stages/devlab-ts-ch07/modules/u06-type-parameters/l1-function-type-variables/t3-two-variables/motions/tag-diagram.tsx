// 場面 2・3 の右側の図。関数 tag の箱、型変数の札 (A・B)、入口と出口、戻り値のタプルを描く。
// 色: 型変数 A・B = 紫、Book = 青、string と「貸出中」の値 = 濃い灰色、強調 = ピンク。

import type { ReactNode } from "react";
import {
  appear,
  blue,
  darkGrey,
  Diagram,
  HArrow,
  lerp,
  midGrey,
  mono,
  monoStyle,
  pink,
  SvgChip,
  violet,
} from "./pair-parts";

export type TagDiagramState = {
  /** 箱 tag */
  box: number;
  /** 型変数の札 (A =  B = ) */
  card: number;
  /** 入口の矢印・名前・型の欄 */
  inlet: number;
  /** 出口の矢印・戻り値・タプル */
  outlet: number;
  /** 札と入口の A が Book に、B が string に替わる進み具合 */
  fillA: number;
  fillB: number;
  /** タプルの 2 つの欄が Book・string に替わる進み具合 */
  outFill: number;
  /** 渡す値の札が現れる進み具合と、矢印に沿って進む進み具合 */
  valuesIn: number;
  travelBook: number;
  travelLabel: number;
  /** タプルを囲むピンクの枠 */
  frame: number;
};

export const idleState: TagDiagramState = {
  box: 0,
  card: 0,
  inlet: 0,
  outlet: 0,
  fillA: 0,
  fillB: 0,
  outFill: 0,
  valuesIn: 0,
  travelBook: 0,
  travelLabel: 0,
  frame: 0,
};

const unitFont = 34;

function Slot({
  x,
  y,
  width,
  height = 64,
  letter,
  fill,
  filledLabel,
  filledColor,
  opacity = 1,
  fontSize = unitFont,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  letter: string;
  fill: number;
  filledLabel: string;
  filledColor: string;
  opacity?: number;
  fontSize?: number;
}) {
  return (
    <g opacity={opacity}>
      <SvgChip
        x={x}
        y={y}
        width={width}
        height={height}
        label={letter}
        color={violet}
        fontSize={fontSize}
        opacity={1 - fill}
      />
      <SvgChip
        x={x}
        y={y}
        width={width}
        height={height}
        label={filledLabel}
        color={filledColor}
        fontSize={fontSize}
        opacity={fill}
      />
    </g>
  );
}

function ValueTile({
  label,
  color,
  y,
  travel,
  appearIn,
  width,
  family,
}: {
  label: string;
  color: string;
  y: number;
  travel: number;
  appearIn: number;
  width: number;
  family?: string;
}) {
  const fade = travel > 0 ? 1 - Math.max(0, (travel - 0.85) / 0.15) : 1;
  return (
    <SvgChip
      x={lerp(1010, 1160, travel)}
      y={y}
      width={width}
      height={56}
      label={label}
      color={color}
      fontSize={32}
      family={family}
      opacity={appearIn * fade}
    />
  );
}

export const tagLines = [
  "type Book = { id: number; title: string };",
  "function tag<A, B>(item: A, label: B): [A, B] {",
  "  return [item, label];",
  "}",
  'const book: Book = { id: 1, title: "星の庭" };',
  'const tagged = tag(book, "貸出中");',
  "console.log(tagged[0].title); // => 星の庭",
  "console.log(tagged[1]); // => 貸出中",
];

export function TagDiagram({ state, children }: { state: TagDiagramState; children?: ReactNode }) {
  const s = state;
  return (
    <Diagram>
      {children}
      <g opacity={s.card} transform={appear(1480, 285, s.card)}>
        <rect
          x={1200}
          y={230}
          width={560}
          height={110}
          rx={22}
          fill="#fff"
          stroke={violet}
          strokeWidth={6}
        />
        <SvgChip x={1220} y={253} width={64} label="A" color={violet} fontSize={44} />
        <text
          x={1307}
          y={285}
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
          x={1330}
          y={253}
          width={130}
          height={64}
          rx={16}
          fill="none"
          stroke={midGrey}
          strokeWidth={4}
          strokeDasharray="10 8"
          opacity={1 - s.fillA}
        />
        <SvgChip
          x={1330}
          y={253}
          width={130}
          label="Book"
          color={blue}
          fontSize={unitFont}
          opacity={s.fillA}
        />
        <SvgChip x={1490} y={253} width={64} label="B" color={violet} fontSize={44} />
        <text
          x={1577}
          y={285}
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
          x={1600}
          y={253}
          width={130}
          height={64}
          rx={16}
          fill="none"
          stroke={midGrey}
          strokeWidth={4}
          strokeDasharray="10 8"
          opacity={1 - s.fillB}
        />
        <SvgChip
          x={1600}
          y={253}
          width={130}
          label="string"
          color={darkGrey}
          fontSize={30}
          opacity={s.fillB}
        />
      </g>
      <g opacity={s.box} transform={appear(1410, 580, s.box)}>
        <rect
          x={1290}
          y={430}
          width={240}
          height={300}
          rx={30}
          fill="#F1F1F4"
          stroke={midGrey}
          strokeWidth={6}
        />
        <text
          x={1410}
          y={580}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          fontWeight={700}
          fontSize={48}
          style={monoStyle}
        >
          tag
        </text>
      </g>
      <HArrow x1={1060} x2={1280} y={470} draw={s.inlet} />
      <HArrow x1={1060} x2={1280} y={670} draw={s.inlet} />
      <g opacity={s.inlet} fontSize={34} textAnchor="middle" fontFamily={mono} fontWeight={700}>
        <text x={1160} y={412} style={monoStyle}>
          item
        </text>
        <text x={1160} y={637} style={monoStyle}>
          label
        </text>
      </g>
      <Slot
        x={1090}
        y={505}
        width={140}
        letter="A"
        fill={s.fillA}
        filledLabel="Book"
        filledColor={blue}
        opacity={s.inlet}
      />
      <Slot
        x={1090}
        y={705}
        width={140}
        letter="B"
        fill={s.fillB}
        filledLabel="string"
        filledColor={darkGrey}
        opacity={s.inlet}
        fontSize={30}
      />
      <ValueTile
        label="book"
        color={blue}
        y={442}
        travel={s.travelBook}
        appearIn={s.valuesIn}
        width={130}
      />
      <ValueTile
        label="貸出中"
        color={darkGrey}
        y={642}
        travel={s.travelLabel}
        appearIn={s.valuesIn}
        width={150}
        family="Noto Sans JP"
      />
      <HArrow x1={1540} x2={1600} y={580} draw={s.outlet} />
      <g opacity={s.outlet}>
        <text
          x={1765}
          y={470}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={34}
          fontWeight={700}
        >
          戻り値
        </text>
        <rect
          x={1630}
          y={525}
          width={270}
          height={110}
          rx={22}
          fill="#F1F1F4"
          stroke={midGrey}
          strokeWidth={6}
        />
      </g>
      <Slot
        x={1640}
        y={548}
        width={120}
        letter="A"
        fill={s.outFill}
        filledLabel="Book"
        filledColor={blue}
        opacity={s.outlet}
      />
      <Slot
        x={1770}
        y={548}
        width={120}
        letter="B"
        fill={s.outFill}
        filledLabel="string"
        filledColor={darkGrey}
        opacity={s.outlet}
        fontSize={30}
      />
      <rect
        x={1616}
        y={511}
        width={298}
        height={138}
        rx={18}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={s.frame}
      />
    </Diagram>
  );
}
