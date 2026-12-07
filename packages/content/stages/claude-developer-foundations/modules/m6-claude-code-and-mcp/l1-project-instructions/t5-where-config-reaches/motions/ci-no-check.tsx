// 文と動きの対応 (自分の端末と CI を並べる。2 文目は term の文なので部品の文には入らない)
// 0 「ガイドの書式を確認するフックは、自分の端末では動きます。」左に自分の端末の札と緑の○。
// (「CI の実行記録には、その確認がありません。」term の文)
// 1 「CI でも、同じ確認を動かしたいと思います。」右に CI の札と赤の✕。左から右へピンクの矢印。
// 2 「設定をどこに置けばよいでしょうか。」矢印の上に疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Check, Chip, Cross, Doc, Label, Question } from "./lib/parts";
import { Board, colors } from "./lib/shared";

export default function CiNoCheck({ beats }: MotionProps) {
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
                name="ガイドの書式を確認するフック"
                nameColor={colors.violet}
                font={30}
                rowH={50}
                rows={["注文のガイドを直したあと", "書式を確認する"]}
              />
              <Chip
                x={400}
                y={640}
                text="確認が動く"
                fill="white"
                color={colors.ink}
                stroke={colors.gray}
                font={28}
              />
              <Check x={570} y={640} r={22} />
            </g>
          ),
        },
        {
          show: 1,
          children: (
            <g>
              <Label
                x={1460}
                y={310}
                text="CI の実行記録"
                anchor="middle"
                color={colors.muted}
                font={30}
              />
              <Doc
                x={1140}
                y={340}
                w={640}
                name="実行の記録"
                nameColor={colors.muted}
                font={30}
                rowH={50}
                rows={["書式の確認は、ない"]}
              />
              <Chip
                x={1400}
                y={640}
                text="確認なし"
                fill="white"
                color={colors.ink}
                stroke={colors.gray}
                font={28}
              />
              <Cross x={1540} y={640} s={18} />
              <Arrow from={[810, 440]} to={[1110, 440]} color={colors.pink} />
            </g>
          ),
        },
        { show: 2, children: <Question x={960} y={390} /> },
      ]}
    />
  );
}
