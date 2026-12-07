// 文と動きの対応 (左にコード、右に流れ)
// 0 「評価のセットは、ケースを並べて作ります。」コード全体を明るくする。
// 1 「id は、ケースを見分ける番号です。」2 行目。
// 2 「input は、Claude に送る問い合わせです。」3 行目。右に青い札「問い合わせ」から Claude へ矢印。
// 3 「key_phrase は、返答に含まれてほしい語です。」4 行目。右の返答の札にピンクの「14 日」が出る。
// 4 「返答にその語があれば、合格と判定します。」4 行目。返答の札に緑の ○。
// 5 「このように、入力と成功の条件を決めた 1 件が、ケースです。」コード全体を明るくする。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { PANE, caseLines } from "./lib/data";
import { Arrow, Chip, colors, Mark, Panel, progress, Stage, useBeats, useTime } from "./lib/kit";

export default function Case({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 2.6, 3.2, 3.2, 3.2, 3.6]);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={caseLines}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2, 3, 4] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [3] },
          { at: beats[5].start, lines: [0, 1, 2, 3, 4] },
        ]}
        underlines={[
          { line: 2, text: '"input"', color: colors.input, from: beats[2].start },
          { line: 3, text: '"key_phrase"', color: colors.accent, from: beats[3].start },
        ]}
      />
      <Chip
        x={1340}
        y={250}
        text="問い合わせ"
        color={colors.input}
        solid
        font={38}
        amount={progress(at(2), 0.2, 0.4)}
      />
      <Arrow
        from={{ x: 1340, y: 310 }}
        to={{ x: 1340, y: 410 }}
        color={colors.input}
        draw={progress(at(2), 0.7, 0.5)}
      />
      <Chip
        x={1340}
        y={480}
        text="Claude"
        color={colors.claude}
        solid
        font={38}
        amount={progress(at(2), 0.9, 0.4)}
      />
      <Arrow
        from={{ x: 1340, y: 540 }}
        to={{ x: 1340, y: 640 }}
        color={colors.claude}
        draw={progress(at(3), 0, 0.5)}
      />
      <Panel
        x={1000}
        y={680}
        w={780}
        h={170}
        color={colors.claude}
        amount={progress(at(3), 0.3, 0.4)}
      >
        <text x={30} y={66} fontSize={32} fontWeight={600} fill={colors.claude}>
          返答
        </text>
        <text x={30} y={126} fontSize={38} fill={colors.ink}>
          到着後
          <tspan fontWeight={700} fill={colors.accent}>
            {" "}
            14 日{" "}
          </tspan>
          以内なら、返品できます。
        </text>
      </Panel>
      <Mark x={1730} y={765} kind="ok" amount={progress(at(4), 0, 0.4)} size={30} />
    </Stage>
  );
}
