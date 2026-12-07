// 文と動きの対応 (結果)
// 0 「結果には、合否と点数が出ます。」成績の札に「合格」と「735」。
// (「この点数を、スケールスコアと呼びます。」は用語を重ねる文で、この部品の beats には入らない。以降の番号は beats の添字)
// 1 「尺度は 100 から 1,000 で、合格の基準は 720 です。」100〜1,000 の帯と、720 の印、735 の印。
// 2 「分野ごとの正答率も、結果に載ります。」評価 60%・ツール 80% の棒。
// 3 「正答率は、次に復習する分野を探す手がかりです。」低い評価の棒をピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, colors, Ring, Txt } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const BAR = { x: 840, w: 900 };
const at720 = BAR.x + ((720 - 100) / 900) * BAR.w;
const at735 = BAR.x + ((735 - 100) / 900) * BAR.w;

export default function Score({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 4.4, 3.6, 4.2]);
  const show = progress(at(0), 0, 0.5);
  const scale = progress(at(1), 0, 0.5);
  const bars = progress(at(2), 0, 0.5);
  return (
    <Stage>
      <Card x={400} y={420} w={520} h={420} amount={show} color={colors.blue}>
        <Txt y={-120} size={44} color={colors.blue}>
          成績
        </Txt>
        <Txt y={-30} size={64} color={colors.ok}>
          合格
        </Txt>
        <Txt y={110} size={110}>
          735
        </Txt>
      </Card>
      <Appear x={0} y={0} amount={scale}>
        <rect x={BAR.x} y={380} width={BAR.w} height={34} rx={17} fill={colors.gray} />
        <Txt x={BAR.x} y={350} size={34} color={colors.mute}>
          100
        </Txt>
        <Txt x={BAR.x + BAR.w} y={350} size={34} color={colors.mute}>
          1,000
        </Txt>
        <rect x={at720 - 3} y={360} width={6} height={74} fill={colors.accent} />
        <Txt x={at720 - 70} y={490} size={40} color={colors.accent}>
          720
        </Txt>
        <circle cx={at735} cy={397} r={20} fill={colors.blue} />
        <Txt x={at735 + 60} y={490} size={40} color={colors.blue}>
          735
        </Txt>
      </Appear>
      <Chip
        x={1000}
        y={640}
        text="分野ごとの正答率"
        font={34}
        color={colors.violet}
        amount={bars}
      />
      {[
        { name: "評価", pct: 60, color: colors.violet },
        { name: "ツール", pct: 80, color: colors.violet },
      ].map((b, i) => (
        <Appear key={b.name} x={0} y={0} amount={bars}>
          <Txt x={BAR.x - 20} y={745 + i * 100} size={38} anchor="end">
            {b.name}
          </Txt>
          <rect x={BAR.x} y={715 + i * 100} width={BAR.w} height={44} rx={10} fill={colors.soft} />
          <rect
            x={BAR.x}
            y={715 + i * 100}
            width={(BAR.w * b.pct) / 100}
            height={44}
            rx={10}
            fill={b.color}
          />
          <Txt x={BAR.x + BAR.w + 20} y={750 + i * 100} size={38} anchor="start">
            {b.pct}%
          </Txt>
        </Appear>
      ))}
      <Ring
        x={BAR.x + BAR.w / 2 - 100}
        y={737}
        w={BAR.w + 360}
        h={60}
        amount={progress(at(3), 0, 0.3)}
      />
    </Stage>
  );
}
