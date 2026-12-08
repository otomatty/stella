// 文と動きの対応 (左に同じ usage のコード、右に直す前と直した後の費用の棒)
// 0 「いちばん大きいのは、通常入力の 8 ドルです。」input_tokens の行を明るくし、直す前の棒の通常入力 (青 2 + 資料 6) を枠で囲む。
// 1 「毎回送っている資料を、キャッシュできる形に直します。」枠が資料の 6 ドルに寄り、「毎回同じ資料」の札。
// 2 「資料の 600 万トークンは、通常入力から外れます。」input_tokens の行が 2000000 に替わる。直した後の棒が資料の所を空けて出る。
// 3 「60 万が書き込みに、540 万が読み込みに入ります。」2 行が書き換わり、空けた所に資料のキャッシュ分が入る。
// 4 「6 ドルだった資料の費用は、1.29 ドルになります。」資料のキャッシュ分を枠で囲み、「6 ドル → 1.29 ドル」の札。
// 5 「全体は、11.10 ドルから 6.39 ドルに下がりました。」3 行を明るくし、直した後の合計を枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CODE_LINES, colors, Focus, ITEMS, Tag } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

const X0 = 1100;
const PER = 66;
const FIELD = [
  '"input_tokens"',
  '"cache_creation_input_tokens"',
  '"cache_read_input_tokens"',
  '"output_tokens"',
] as const;
const BEFORE = { y: 330, h: 80 };
const AFTER = { y: 580, h: 80 };

function Segment({
  x,
  y,
  w,
  h,
  fill,
  text,
  ink = "white",
  amount = 1,
  opacity = 1,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  text?: string;
  ink?: string;
  amount?: number;
  opacity?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect width={w} height={h} fill={fill} />
      {text ? (
        <text
          x={w / 2}
          y={h / 2 + 10}
          textAnchor="middle"
          fontSize={28}
          fontWeight={700}
          fill={ink}
        >
          {text}
        </text>
      ) : null}
    </Appear>
  );
}

export default function Fix({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const w = {
    other: 2 * PER,
    doc: 6 * PER,
    cache: 1.1 * PER,
    out: 2 * PER,
    newDoc: 1.29 * PER,
  };
  const frameAll = progress(at(0), 0.2, 0.4) * (1 - progress(at(1), 0, 0.3));
  const frameDoc = progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3));
  const frameNew = progress(at(4), 0, 0.4) * (1 - progress(at(5), 0, 0.3));
  const afterIn = progress(at(2), 0.1, 0.5);
  const docOut = progress(at(2), 0, 0.5);
  const newDoc = progress(at(3), 0.2, 0.5);
  const totalAfter = progress(at(5), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={CODE_LINES}
        x={40}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[3].start, lines: [3, 4] },
          { at: beats[5].start, lines: [2, 3, 4] },
        ]}
        underlines={ITEMS.map((item, i) => ({
          line: i + 2,
          text: FIELD[i],
          color: item.color,
          from: beats[0].start,
        }))}
        swaps={[
          { line: 2, to: '  "input_tokens": 2000000,', at: beats[2].start },
          { line: 3, to: '  "cache_creation_input_tokens": 1400000,', at: beats[3].start },
          { line: 4, to: '  "cache_read_input_tokens": 6400000,', at: beats[3].start },
        ]}
      />
      <Appear x={X0} y={BEFORE.y - 34} amount={progress(at(0), 0, 0.4)}>
        <text fontSize={30} fontWeight={700} fill={colors.ink}>
          直す前
        </text>
        <text x={750} textAnchor="end" fontSize={32} fontWeight={700} fill={colors.ink}>
          11.10 ドル
        </text>
      </Appear>
      <g transform={`translate(${X0} ${BEFORE.y})`}>
        <Segment
          x={0}
          y={0}
          w={w.other}
          h={BEFORE.h}
          fill={colors.input}
          text="2 ドル"
          amount={progress(at(0), 0, 0.4)}
        />
        <Segment
          x={w.other}
          y={0}
          w={w.doc}
          h={BEFORE.h}
          fill={colors.inputTint}
          text="6 ドル"
          ink={colors.ink}
          amount={progress(at(0), 0.1, 0.4)}
          opacity={1 - docOut * 0.7}
        />
        <Segment
          x={w.other + w.doc}
          y={0}
          w={w.cache}
          h={BEFORE.h}
          fill={colors.cache}
          amount={progress(at(0), 0.2, 0.4)}
        />
        <Segment
          x={w.other + w.doc + w.cache}
          y={0}
          w={w.out}
          h={BEFORE.h}
          fill={colors.output}
          text="2 ドル"
          amount={progress(at(0), 0.3, 0.4)}
        />
      </g>
      <Focus
        x={X0}
        y={BEFORE.y}
        width={w.other + w.doc}
        height={BEFORE.h}
        amount={frameAll}
        radius={6}
      />
      <Focus
        x={X0 + w.other}
        y={BEFORE.y}
        width={w.doc}
        height={BEFORE.h}
        amount={frameDoc}
        radius={6}
      />
      <Tag
        x={X0 + 190}
        y={BEFORE.y - 82}
        text="毎回同じ資料"
        amount={progress(at(1), 0.1, 0.4) * (1 - progress(at(2), 0, 0.3))}
      />

      <Appear x={X0} y={AFTER.y - 34} amount={afterIn}>
        <text fontSize={30} fontWeight={700} fill={colors.ink}>
          直した後
        </text>
      </Appear>
      <Appear x={X0 + 750} y={AFTER.y - 34} amount={totalAfter}>
        <text textAnchor="end" fontSize={32} fontWeight={700} fill={colors.ink}>
          6.39 ドル
        </text>
      </Appear>
      <g transform={`translate(${X0} ${AFTER.y})`}>
        <Segment
          x={0}
          y={0}
          w={w.other}
          h={AFTER.h}
          fill={colors.input}
          text="2 ドル"
          amount={afterIn}
        />
        <Appear x={w.other} amount={afterIn}>
          <rect
            width={w.newDoc}
            height={AFTER.h}
            fill="none"
            stroke={colors.cacheTint}
            strokeWidth={3}
            strokeDasharray="10 8"
          />
        </Appear>
        <Segment
          x={w.other}
          y={0}
          w={w.newDoc}
          h={AFTER.h}
          fill={colors.cacheTint}
          text="1.29"
          ink={colors.ink}
          amount={newDoc}
        />
        <Segment
          x={w.other + w.newDoc}
          y={0}
          w={w.cache}
          h={AFTER.h}
          fill={colors.cache}
          amount={afterIn}
        />
        <Segment
          x={w.other + w.newDoc + w.cache}
          y={0}
          w={w.out}
          h={AFTER.h}
          fill={colors.output}
          text="2 ドル"
          amount={afterIn}
        />
      </g>
      <Focus
        x={X0 + w.other}
        y={AFTER.y}
        width={w.newDoc}
        height={AFTER.h}
        amount={frameNew}
        radius={6}
      />
      <Tag
        x={X0 + w.other - 10}
        y={AFTER.y + AFTER.h + 24}
        text="6 ドル → 1.29 ドル"
        amount={progress(at(4), 0.2, 0.4)}
      />
      <Focus
        x={X0 + 750 - 176}
        y={AFTER.y - 74}
        width={176}
        height={50}
        amount={totalAfter}
        radius={10}
      />
      <g transform="translate(1100 800)">
        {[
          { label: "通常入力", color: colors.input },
          { label: "キャッシュ", color: colors.cache },
          { label: "出力", color: colors.output },
        ].map((entry, i) => (
          <g key={entry.label} transform={`translate(${i * 240} 0)`}>
            <rect y={-22} width={26} height={26} rx={5} fill={entry.color} />
            <text x={40} fontSize={26} fill={colors.ink}>
              {entry.label}
            </text>
          </g>
        ))}
      </g>
    </Stage>
  );
}
