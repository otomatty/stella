// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「夜の注文サポートで、失敗した問い合わせが 3 件ありました。」問い合わせの札 R41・R42・R43 が順に出る。
// 1 「R41 は 429、R42 は 529、R43 は 400 で失敗しました。」札に HTTP ステータスの札が付く (429 青・529 紫・400 赤)。
// 2 「いまは、どの失敗も、同じようにすぐ送り直しています。」札の下に送り直しの矢印が 3 本出る。
// 3 「通るものだけを、送り直したいと思います。」矢印が薄くなり、ピンクの破線の丸が 3 つ出る。
// 4 「どの番号なら、送り直す意味があるでしょうか。」破線の丸にピンクの「?」が出る。
//
// 主な矩形 [x, y, 幅, 高さ]: 札 [300,300,360,240]・[780,300,360,240]・[1260,300,360,240]。矢印の輪は y=640。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Box, colors, Label, Loop, Pill, Question } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const rows = [
  { id: "R41", status: "HTTP 429", color: colors.blue },
  { id: "R42", status: "HTTP 529", color: colors.violet },
  { id: "R43", status: "HTTP 400", color: colors.red },
];
const XS = [420, 960, 1500];

export default function Log({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 2.6, 2.4, 1.8, 1.8]);
  return (
    <Stage>
      {rows.map((row, i) => {
        const dim = 1 - 0.65 * progress(at(3), 0, 0.4);
        return (
          <g key={row.id}>
            <Box
              x={XS[i]}
              y={420}
              width={380}
              height={250}
              amount={progress(at(0), 0.2 + i * 0.5, 0.45)}
            >
              <Label y={-52} text={`問い合わせ ${row.id}`} size={34} mono />
              <Label y={-2} text="失敗" size={30} color={colors.muted} />
            </Box>
            <Pill
              x={XS[i]}
              y={470}
              text={row.status}
              font={36}
              fill={row.color}
              color="white"
              mono
              amount={progress(at(1), i * 0.5, 0.4)}
            />
            <g opacity={dim}>
              <Loop x={XS[i]} y={700} draw={progress(at(2), 0.1 + i * 0.5, 0.6)} />
            </g>
            <Appear
              x={XS[i] + 84}
              y={712}
              amount={progress(at(2), 0.1 + i * 0.5, 0.4)}
              opacity={dim}
            >
              <Label text="送り直し" size={30} anchor="start" />
            </Appear>
            <Appear x={XS[i]} y={700} amount={progress(at(3), 0.2, 0.4)}>
              <circle
                r={64}
                fill="none"
                stroke={colors.accent}
                strokeWidth={5}
                strokeDasharray="12 10"
              />
            </Appear>
            <Question x={XS[i]} y={700} amount={progress(at(4), i * 0.25, 0.4)} r={34} />
          </g>
        );
      })}
    </Stage>
  );
}
