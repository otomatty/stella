// 文と動きの対応 (場面 → やりたいこと → 問い。約束のファイルの札を並べる)
// 0 「注文サポートの開発に、会社とチームの約束のファイルがあります。」会社 (紫の名前)・チーム (青の名前) の札が出る。
// 1 「会社は記録の書き方、チームはテストの手順を決めています。」2 枚の札をピンクの枠で囲む。
// 2 「ここに、自分用の作業メモの置き場所を足したいと思います。」右に自分用 (灰色の名前) の札が破線の枠で出る。
// 3 「チームの約束は、この追加で、どうなるでしょうか。」チームの札の角に疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Doc, docHeight, Question } from "./lib/parts";
import { Board, colors } from "./lib/shared";

const W = 520;
const Y = 340;
const H = docHeight(1, 56);

export default function ThreeFiles({ beats }: MotionProps) {
  return (
    <Board
      beats={beats}
      items={[
        {
          show: 0,
          ring: { box: [100, Y, W, H], from: 1, to: 2 },
          children: (
            <Doc
              x={100}
              y={Y}
              w={W}
              name="会社の約束"
              nameColor={colors.violet}
              font={30}
              rowH={56}
              rows={["記録の書き方"]}
            />
          ),
        },
        {
          show: 0,
          delay: 0.2,
          ring: { box: [660, Y, W, H], from: 1, to: 2 },
          children: (
            <Doc
              x={660}
              y={Y}
              w={W}
              name="チームの約束"
              nameColor={colors.blue}
              font={30}
              rowH={56}
              rows={["テストの手順"]}
            />
          ),
        },
        {
          show: 2,
          children: (
            <g>
              <Doc
                x={1220}
                y={Y}
                w={W}
                name="自分用の約束"
                nameColor={colors.muted}
                font={30}
                rowH={56}
                rows={["作業メモの置き場所"]}
              />
              <rect
                x={1214}
                y={Y - 6}
                width={W + 12}
                height={H + 12}
                rx={20}
                fill="none"
                stroke={colors.pink}
                strokeWidth={4}
                strokeDasharray="14 10"
              />
            </g>
          ),
        },
        { show: 3, children: <Question x={660 + W - 10} y={Y - 10} /> },
      ]}
    />
  );
}
