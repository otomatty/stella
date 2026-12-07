// 文と動きの対応 (左に時間と問題数、右に採点結果)
// 0 「本番の試験は、120 分で 70 問です。」左にタイマー (120 分)、中央に問題の束 (70 問)。
// (「模擬試験も、時間を計って通しで解きます。」は用語の幕。motion の beats には入らない)
// 1 「解き終えると、採点の結果が届きます。」束から右へ矢印。「採点結果」の札が出る。
// 2 「本番の結果には、領域ごとの正解率も付きます。」札に「領域ごとの正解率」の行。ピンクの枠で囲む。
// 3 「この教材の模擬試験では、間違えた設問も結果に並びます。」札に「間違えた設問」の行と「設問 31」の札。
// 4 「この 1 問から、弱点を見つけたいと思います。」「設問 31」の札をピンクの枠で囲む。
// 5 「何を手がかりにすればよいでしょうか。」「設問 31」の札の右にピンクの「?」。
//
// 主な矩形 [x, y, 幅, 高さ]: タイマー [170,350,260,260]、問題の束 [630,320,260,320]、結果の札 [1170,270,620,420]。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Pill, RightArrow } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Solved({ beats }: MotionProps) {
  const at = useBeats(beats, [2.2, 2.0, 2.6, 3.2, 2.6, 2.2]);
  return (
    <Stage>
      <Appear x={300} y={480} amount={progress(at(0), 0, 0.5)}>
        <circle r={130} fill="white" stroke={colors.gray} strokeWidth={16} />
        <path
          d="M 0 -130 A 130 130 0 1 1 -129 -16"
          fill="none"
          stroke={colors.ink}
          strokeWidth={16}
          strokeLinecap="round"
        />
        <text y={20} textAnchor="middle" fontSize={64} fontWeight={700} fill={colors.ink}>
          120 分
        </text>
      </Appear>
      <Appear x={760} y={480} amount={progress(at(0), 0.5, 0.5)}>
        <rect
          x={-110}
          y={-140}
          width={240}
          height={300}
          rx={14}
          fill="white"
          stroke={colors.gray}
          strokeWidth={6}
        />
        <rect
          x={-120}
          y={-150}
          width={240}
          height={300}
          rx={14}
          fill="white"
          stroke={colors.gray}
          strokeWidth={6}
        />
        <rect
          x={-130}
          y={-160}
          width={240}
          height={300}
          rx={14}
          fill="white"
          stroke={colors.gray}
          strokeWidth={6}
        />
        <text x={-10} y={20} textAnchor="middle" fontSize={64} fontWeight={700} fill={colors.ink}>
          70 問
        </text>
      </Appear>
      <RightArrow x0={920} x1={1130} y={480} draw={progress(at(1), 0, 0.5)} />
      <Appear x={1480} y={480} amount={progress(at(1), 0.3, 0.5)}>
        <rect
          x={-310}
          y={-210}
          width={620}
          height={420}
          rx={20}
          fill="white"
          stroke={colors.gray}
          strokeWidth={6}
        />
        <text x={-270} y={-140} fontSize={44} fontWeight={700} fill={colors.ink}>
          採点結果
        </text>
        <Appear y={-50} amount={progress(at(2), 0, 0.4)}>
          <text x={-270} fontSize={36} fill={colors.ink}>
            領域ごとの正解率
          </text>
          <rect
            x={-290}
            y={-44}
            width={580}
            height={70}
            rx={12}
            fill="none"
            stroke={colors.accent}
            strokeWidth={4}
            opacity={progress(at(2), 0.2, 0.3) * (1 - progress(at(3), 0, 0.2))}
          />
        </Appear>
        <Appear y={60} amount={progress(at(3), 0, 0.4)}>
          <text x={-270} fontSize={36} fill={colors.ink}>
            間違えた設問
          </text>
        </Appear>
        <Pill
          x={-140}
          y={140}
          text="設問 31"
          font={34}
          fill={colors.gray}
          amount={progress(at(3), 0.3, 0.4)}
          frame={progress(at(4), 0, 0.3) * (1 - progress(at(5), 0, 0.2))}
        />
        <Appear x={150} y={160} amount={progress(at(5), 0, 0.4)}>
          <text textAnchor="middle" fontSize={120} fontWeight={700} fill={colors.accent}>
            ?
          </text>
        </Appear>
      </Appear>
    </Stage>
  );
}
