// 文と動きの対応 (CLAUDE.md と自動メモリーを並べる)
// 0 「CLAUDE.md は、人が書く指示と決まりです。」左の札 (紫の名前)。ピンクの枠。
// 1 「Claude が、直されたことから覚える記録もあります。」右の札 (青の名前)。ピンクの枠。
// (2 「この記録を、自動メモリーと呼びます。」term の文。部品の文には入らない)
// 以下の番号は部品の文の番号。
// 2 「どちらも、指示として読まれるだけで、必ず守られる設定ではありません。」下に「指示として読まれる」の札と、✕を付けた「必ず守られる」の札。
// 3 「必ず守らせたい処理には、別の仕組みを使います。」下に「別の仕組みを使う」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Cross, Doc } from "./lib/parts";
import { Board, colors } from "./lib/shared";

const ROWS = 64;
const DOC_H = 60 + 18 + 2 * ROWS + 14;

export default function Memory({ beats }: MotionProps) {
  return (
    <Board
      beats={beats}
      items={[
        {
          show: 0,
          ring: { box: [120, 290, 780, DOC_H], from: 0, to: 1 },
          children: (
            <Doc
              x={120}
              y={290}
              w={780}
              name="CLAUDE.md"
              nameColor={colors.violet}
              font={32}
              rowH={ROWS}
              rows={["書く人: あなた", "中身: 指示と決まり"]}
            />
          ),
        },
        {
          show: 1,
          ring: { box: [1020, 290, 780, DOC_H], from: 1, to: 2 },
          children: (
            <Doc
              x={1020}
              y={290}
              w={780}
              name="自動メモリー"
              nameColor={colors.blue}
              font={32}
              rowH={ROWS}
              rows={["書く人: Claude", "中身: 直されたことの学び"]}
            />
          ),
        },
        {
          show: 2,
          children: (
            <g>
              <Arrow from={[510, 290 + DOC_H + 14]} to={[690, 660]} />
              <Arrow from={[1410, 290 + DOC_H + 14]} to={[1230, 660]} />
              <Chip x={640} y={720} text="指示として読まれる" fill={colors.pink} font={30} />
              <Chip
                x={1280}
                y={720}
                text="必ず守られる"
                fill="white"
                color={colors.ink}
                stroke={colors.gray}
                font={30}
              />
              <Cross x={1450} y={720} s={22} />
            </g>
          ),
        },
        {
          show: 3,
          children: <Chip x={960} y={860} text="別の仕組みを使う" fill={colors.muted} font={30} />,
        },
      ]}
    />
  );
}
