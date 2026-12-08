// 文と動きの対応 (図だけ。手引き 100 万トークンの費用が、キャッシュとバッチで下がる)
// 0 「手引きの 100 万トークンを、通常の入力で送ると 1 ドルとします。」青の棒 (1 ドル)。
// 1 「キャッシュから読むと、この例では 0.10 ドルです。」灰の棒 (0.10 ドル)。
// 2 「バッチの割引は、キャッシュした分にもかかります。」紫の「× 0.5」の札が灰の棒の下に出る。
// 3 「重ねると、0.05 ドルになります。」紫の棒 (0.05 ドル) をピンクの枠で囲む。
// 4 「キャッシュとバッチは、どちらか一方ではありません。」灰と紫の 2 本をまとめて枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Focus, Tag } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const X0 = 760;
const PER = 880;
const ROWS = [
  { label: "通常入力", cost: 1, text: "1 ドル", color: colors.guide, y: 290 },
  { label: "キャッシュの読み込み", cost: 0.1, text: "0.10 ドル", color: colors.cache, y: 480 },
  { label: "さらにバッチ", cost: 0.05, text: "0.05 ドル", color: colors.batch, y: 700 },
] as const;

export default function StackPrice({ beats }: MotionProps) {
  const at = useBeats(beats);
  const reveal = [progress(at(0), 0, 0.5), progress(at(1), 0, 0.5), progress(at(3), 0, 0.5)];
  const focusLast = progress(at(3), 0.3, 0.4) * (1 - progress(at(4), 0, 0.3));
  const focusBoth = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <Appear x={X0} y={200} amount={progress(at(0), 0, 0.4)}>
        <text fontSize={30} fontWeight={700} fill={colors.ink}>
          手引き 100 万トークンの費用 (この例)
        </text>
      </Appear>
      {ROWS.map((row, i) => (
        <Appear key={row.label} x={0} y={row.y} amount={reveal[i]}>
          <text x={X0 - 40} y={50} textAnchor="end" fontSize={30} fontWeight={600} fill={row.color}>
            {row.label}
          </text>
          <rect
            x={X0}
            y={14}
            width={Math.max(8, row.cost * PER)}
            height={52}
            rx={8}
            fill={row.color}
          />
          <text
            x={X0 + Math.max(8, row.cost * PER) + 22}
            y={54}
            fontSize={34}
            fontWeight={700}
            fill={colors.ink}
          >
            {row.text}
          </text>
        </Appear>
      ))}
      <Tag
        x={X0}
        y={580}
        text="バッチ × 0.5"
        fill={colors.batch}
        color="white"
        stroke={colors.batch}
        amount={progress(at(2), 0, 0.4) * (1 - progress(at(3), 0, 0.3))}
      />
      <Focus x={X0} y={ROWS[2].y + 14} width={80} height={52} amount={focusLast} radius={10} />
      <Focus
        x={X0 - 520}
        y={ROWS[1].y - 6}
        width={1280}
        height={ROWS[2].y - ROWS[1].y + 90}
        amount={focusBoth}
        radius={20}
      />
    </Stage>
  );
}
