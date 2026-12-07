// 文と動きの対応 (左に結果の JSON、右に集計スクリプト)
// 0 「json の出力は、このような形で届きます。」右にスクリプトの枠。点線の「要約」「費用」の札。
// 1 「result に、回答の本文が入ります。」4 行目を明るくし result に青い下線。「要約」に青い札。
// 2 「total_cost_usd に、米ドルでの推定費用が入ります。」5 行目に琥珀の下線。「費用」に琥珀の札。
// 3 「subtype は、成功か、予算上限などでの終了かを表します。」3 行目に紫の下線。紫の success と error_max_budget_usd の札。
// 4 「スクリプトは、subtype が success のときに、result を取り出します。」success の札に ○ と矢印。
// 5 「予算上限で終わった実行は、上限に達したと記録します。」error_max_budget_usd の札に矢印。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Panel, colors } from "./lib/parts";
import { progress, Stage, useBeats, useTime } from "./lib/shared";

export const lines = [
  "{",
  '  "type": "result",',
  '  "subtype": "success",',
  '  "result": "在庫は 3 点を補充します",',
  '  "total_cost_usd": 0.0421',
  "}",
];

export default function Fields({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={290}
        width={976}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [4] },
          { at: beats[3].start, lines: [2] },
          { at: beats[4].start, lines: [2, 3] },
        ]}
        underlines={[
          { line: 3, text: "result", color: colors.blue, from: beats[1].start },
          { line: 4, text: "total_cost_usd", color: colors.amber, from: beats[2].start },
          { line: 2, text: "subtype", color: colors.violet, from: beats[3].start },
        ]}
      />
      <Panel
        x={1060}
        y={250}
        width={820}
        height={610}
        title="集計スクリプト"
        amount={progress(at(0), 0, 0.5)}
      />
      <Chip
        left
        x={1110}
        y={350}
        text="要約"
        color={colors.accent}
        dashed
        font={34}
        amount={progress(at(0), 0.3, 0.4)}
      />
      <Chip
        left
        x={1110}
        y={470}
        text="費用"
        color={colors.accent}
        dashed
        font={34}
        amount={progress(at(0), 0.6, 0.4)}
      />
      <Chip
        left
        x={1250}
        y={350}
        text="回答の本文"
        color={colors.blue}
        solid
        font={32}
        amount={progress(at(1), 0, 0.4)}
      />
      <Chip
        left
        x={1250}
        y={470}
        text="米ドルの推定費用"
        color={colors.amber}
        solid
        font={32}
        amount={progress(at(2), 0, 0.4)}
      />
      <Chip
        left
        x={1110}
        y={620}
        text="success"
        mono
        color={colors.violet}
        font={32}
        amount={progress(at(3), 0, 0.4)}
      />
      <Chip
        left
        x={1110}
        y={750}
        text="error_max_budget_usd"
        mono
        color={colors.violet}
        font={32}
        amount={progress(at(3), 0.4, 0.4)}
      />
      <Arrow
        from={{ x: 1330, y: 620 }}
        to={{ x: 1440, y: 620 }}
        color={colors.blue}
        draw={progress(at(4), 0.2, 0.5)}
      />
      <Chip
        left
        x={1455}
        y={620}
        text="要約を取り出す"
        color={colors.blue}
        solid
        font={30}
        amount={progress(at(4), 0.6, 0.4)}
      />
      <Arrow
        from={{ x: 1565, y: 750 }}
        to={{ x: 1630, y: 750 }}
        color={colors.violet}
        draw={progress(at(5), 0, 0.5)}
      />
      <Chip
        left
        x={1645}
        y={750}
        text="上限と記録"
        color={colors.violet}
        solid
        font={30}
        amount={progress(at(5), 0.4, 0.4)}
      />
    </Stage>
  );
}
