// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// motion の beats は、用語の幕 (term) の文を数えない。
// 0 「返品の問い合わせに、商品の写真を 12 枚添えて送ります。」左に問い合わせの枠と、写真 12 枚が順に出る。
// (用語の幕 「応答は、HTTP ステータス 413 でした。」)
// 1 「同じものを送り直しても、また 413 が返ります。」右に API の枠、矢印、紫の HTTP 413 の札が 2 つ。送り直しの矢印。
// 2 「返品の写真を使って、通る形で送りたいと思います。」問い合わせの枠をピンクの破線で囲む。
// 3 「どこを直せばよいでしょうか。」ピンクの「?」が出る。
//
// 主な矩形 [x, y, 幅, 高さ]: 問い合わせ [190,230,600,500]、API [1290,330,380,200]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { PhotoGrid } from "./lib/photos";
import { Arrow, Box, colors, Label, Loop, Pill, Question } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function PhotosFail({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.4, 3.2, 1.6]);
  return (
    <Stage>
      <Box x={490} y={480} width={600} height={500} amount={progress(at(0), 0, 0.5)}>
        <Label y={-190} text="返品の問い合わせ" size={36} />
      </Box>
      <PhotoGrid
        x={490}
        y={510}
        size={92}
        gap={18}
        amounts={Array.from({ length: 12 }, (_, i) => progress(at(0), 0.5 + i * 0.18, 0.3))}
      />
      <Arrow from={{ x: 810, y: 430 }} to={{ x: 1260, y: 430 }} draw={progress(at(1), 0, 0.7)} />
      <Box x={1480} y={430} width={380} height={200} amount={progress(at(1), 0, 0.5)}>
        <Label y={12} text="API" size={44} />
      </Box>
      <Pill
        x={1480}
        y={620}
        text="HTTP 413"
        font={34}
        fill={colors.violet}
        color="white"
        mono
        amount={progress(at(1), 0.8, 0.4)}
      />
      <Loop x={1060} y={620} draw={progress(at(1), 1.6, 0.7)} r={40} />
      <Pill
        x={1480}
        y={720}
        text="HTTP 413"
        font={34}
        fill={colors.violet}
        color="white"
        mono
        amount={progress(at(1), 2.4, 0.4)}
      />
      <Appear x={490} y={480} amount={progress(at(2), 0.2, 0.4)}>
        <rect
          x={-318}
          y={-268}
          width={636}
          height={536}
          rx={26}
          fill="none"
          stroke={colors.accent}
          strokeWidth={6}
          strokeDasharray="16 12"
        />
      </Appear>
      <Question x={490} y={160} amount={progress(at(3), 0, 0.4)} r={40} />
    </Stage>
  );
}
