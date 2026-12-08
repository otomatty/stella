// 文と動きの対応 (場面 → やりたいこと → 問い。自分の端末と同僚の端末を並べる)
// 0 「自分のホームの設定に、.env の編集を止めるフックを書きました。」左に自分の端末の札 (~/.claude/settings.json)。
// 1 「自分の Claude Code では、.env の編集が止まります。」左の札の下に、緑の○の「編集が止まる」。
// 2 「でも、同僚の Claude Code では、止まりません。」右に同僚の端末の札と、赤の✕の「止まらない」。
// 3 「チーム全員の Claude Code で、同じように止めたいと思います。」左から右へ、ピンクの矢印。
// 4 「どのファイルに書けばよいでしょうか。」矢印の上に疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Check, Chip, Cross, Doc, Label, Question } from "./lib/parts";
import { Board, colors } from "./lib/shared";

export default function HomeOnly({ beats }: MotionProps) {
  return (
    <Board
      beats={beats}
      items={[
        {
          show: 0,
          children: (
            <g>
              <Label
                x={460}
                y={310}
                text="自分の端末"
                anchor="middle"
                color={colors.muted}
                font={30}
              />
              <Doc
                x={140}
                y={340}
                w={640}
                name="~/.claude/settings.json"
                nameColor={colors.violet}
                font={30}
                rowH={50}
                rows={["フック: .env の編集を", "止める"]}
              />
            </g>
          ),
        },
        {
          show: 1,
          children: (
            <g>
              <Chip
                x={400}
                y={640}
                text="編集が止まる"
                fill="white"
                color={colors.ink}
                stroke={colors.gray}
                font={28}
              />
              <Check x={610} y={640} r={22} />
            </g>
          ),
        },
        {
          show: 2,
          children: (
            <g>
              <Label
                x={1460}
                y={310}
                text="同僚の端末"
                anchor="middle"
                color={colors.muted}
                font={30}
              />
              <Doc
                x={1140}
                y={340}
                w={640}
                name="~/.claude/settings.json"
                nameColor={colors.muted}
                font={30}
                rowH={50}
                rows={["フックの設定は、ない"]}
              />
              <Chip
                x={1400}
                y={640}
                text="止まらない"
                fill="white"
                color={colors.ink}
                stroke={colors.gray}
                font={28}
              />
              <Cross x={1580} y={640} s={18} />
            </g>
          ),
        },
        { show: 3, children: <Arrow from={[810, 440]} to={[1110, 440]} color={colors.pink} /> },
        { show: 4, children: <Question x={960} y={390} /> },
      ]}
    />
  );
}
