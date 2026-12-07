// 文と動きの対応 (左に利用者、右に Claude の席とウェブ)
// 0 「利用者が、配送の遅れについて尋ねました。」スマホに青い吹き出し。
// 1 「最新の配送の情報は、手元のデータにありません。」Claude の席と、空の点線の札「最新の情報」に✕。
// 2 「ウェブで調べて、答えたいと思います。」青いブラウザーの窓 (点線) と、スマホにピンク点線の吹き出し。
// 3 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";
import { ClaudeDesk, colors, Cross, Learner, QuestionMark, Slip, TABLE_Y } from "./lib/parts";

function Browser({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <text y={-12} textAnchor="middle" fontSize={26} fill={colors.ink}>
        ウェブ
      </text>
      <rect
        x={-130}
        y={0}
        width={260}
        height={170}
        rx={14}
        fill="white"
        stroke={colors.app}
        strokeWidth={5}
        strokeDasharray="10 8"
      />
      <rect x={-130} y={0} width={260} height={36} rx={14} fill={colors.app} />
      <rect x={-100} y={64} width={200} height={14} rx={7} fill={colors.gray} />
      <rect x={-100} y={94} width={150} height={14} rx={7} fill={colors.gray} />
      <rect x={-100} y={124} width={180} height={14} rx={7} fill={colors.gray} />
    </Appear>
  );
}

export default function Ask({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 3.4, 3.0, 1.6]);
  const time = useSeconds();
  return (
    <Stage>
      <Learner
        ask={progress(at(0), 0.3, 0.4)}
        askLines={["配送は遅れて", "いますか？"]}
        notice={progress(at(2), 0.3, 0.5)}
        noticeLines={["最新の情報を", "お知らせします"]}
      />
      <Appear x={1350} y={TABLE_Y} amount={progress(at(1), 0, 0.5)}>
        <ClaudeDesk time={time} reading={progress(at(1), 0.2, 0.5)} />
      </Appear>
      <Slip
        x={1790}
        y={380}
        width={220}
        rows={[{ text: "最新の情報", color: colors.ink }]}
        fontSize={24}
        dashed
        amount={progress(at(1), 0.6, 0.4)}
        opacity={0.8}
      />
      <Cross x={1790} y={470} amount={progress(at(1), 1.0, 0.3)} />
      <Browser x={1090} y={400} amount={progress(at(2), 0, 0.5)} />
      <QuestionMark x={870} y={470} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
