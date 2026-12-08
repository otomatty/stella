// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、規程の順番を、行の並びで決めます。」4 行すべてを明るくする。右に「注文を照合する」「到着を確認する」「返金額を計算する」の札 (青) と矢印。
// 1 「最初の行で、注文を照合します。」1 行目を明るくし matchOrder に青の下線。「注文を照合する」の札をピンクの枠で囲む。
// 2 「照合した注文だけが、次の段へ渡ります。」1〜2 行目を明るくし matched に青の下線。1 枚目から 2 枚目への矢印をピンクにする。
// 3 「計算まで、順番は変わりません。」3 行目を明るくし calcRefund に青の下線。「返金額を計算する」の札をピンクの枠で囲む。
// 4 「最後に、各段の入力と結果を、記録に残します。」4 行目を明るくし saveLog に紫の下線。各札の右に「記録」の点線の札が出る。
// 5 「これで、規程の順に進んだことを、記録から説明できます。」4 行すべてを明るくし、「記録」の札をピンクの枠で囲む。
// 6 「監査や、誤りを許せない業務では、手順を固定します。」青の「手順を固定する」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card } from "./lib/figure";
import { Arrow, Chip, colors } from "./lib/parts";
import { pulseOf } from "./lib/pulse";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const matched = await matchOrder(request);",
  "const arrived = await checkArrival(matched);",
  "const refund = await calcRefund(arrived);",
  "await saveLog({ matched, arrived, refund });",
];
const titles = ["注文を照合する", "到着を確認する", "返金額を計算する"];
const X = 1250;
const ys = [250, 450, 650];

export default function Fixed({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 2.6, 3.6, 3.0, 4.0, 4.4, 4.0]);
  const time = useSeconds();
  const rec = progress(at(4), 0.3, 0.4);
  const recFrame = pulseOf(at, 5, true) * (1 - progress(at(6), 0, 0.2));
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={380}
        width={976}
        time={time}
        fontSize={30}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2, 3] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [0, 1] },
          { at: beats[3].start, lines: [2] },
          { at: beats[4].start, lines: [3] },
          { at: beats[5].start, lines: [0, 1, 2, 3] },
        ]}
        underlines={[
          { line: 0, text: "matchOrder", color: colors.app, from: beats[1].start },
          { line: 0, text: "matched", color: colors.app, from: beats[2].start },
          { line: 1, text: "matched", color: colors.app, from: beats[2].start },
          { line: 2, text: "calcRefund", color: colors.app, from: beats[3].start },
          { line: 3, text: "saveLog", color: colors.claude, from: beats[4].start },
        ]}
      />
      {titles.map((t, i) => (
        <g key={t}>
          <Card
            x={X}
            y={ys[i]}
            w={400}
            h={100}
            title={t}
            color={colors.app}
            size={32}
            amount={progress(at(0), 0.3 + i * 0.4, 0.4)}
            frame={i === 0 ? pulseOf(at, 1) : i === 2 ? pulseOf(at, 3) : 0}
          />
          <Card
            x={1700}
            y={ys[i]}
            w={200}
            h={100}
            title="記録"
            color={colors.ink}
            dashed
            size={30}
            amount={rec}
            frame={recFrame}
          />
          <Arrow
            from={{ x: X + 205, y: ys[i] }}
            to={{ x: 1590, y: ys[i] }}
            color={colors.ink}
            draw={rec}
            width={5}
          />
        </g>
      ))}
      {[0, 1].map((i) => (
        <Arrow
          key={i}
          from={{ x: X, y: ys[i] + 55 }}
          to={{ x: X, y: ys[i + 1] - 55 }}
          color={
            i === 0
              ? progress(at(2), 0.2, 0.3) > 0.5 && progress(at(3), 0, 0.2) < 0.5
                ? colors.accent
                : colors.app
              : colors.app
          }
          draw={progress(at(0), 0.6 + i * 0.4, 0.4)}
          width={6}
        />
      ))}
      <Chip
        x={1450}
        y={880}
        text="手順を固定する"
        color={colors.app}
        solid
        amount={progress(at(6), 0.3, 0.4)}
      />
    </Stage>
  );
}
