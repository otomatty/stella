// 文と動きの対応 (場面 → やりたいこと → 問い。リクエストの札 2 枚で見せる)
// 0 「注文サポートは、同じ指示を毎回送っています。」1 回目と 2 回目の札が出る (指示・区切り・質問)。
// 1 「続けて 2 回送ると、1 回目は書き込みになりました。」1 回目の下に「書き込み」。
// 2 「2 回目も書き込みになり、読み込みは 0 のままです。」2 回目の下に「書き込み」と赤い「読み込み 0」。
// 3 「読み込めるように、原因を調べたいと思います。」読み込み 0 をピンクの枠で囲む。
// 4 「どうすればよいでしょうか。」疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, Focus, Question, Stage, progress, useBeats } from "./lib/kit";
import { CARD_H, FlagLabel, RequestCard, flagX } from "./lib/request";

const X = 560;
const Y1 = 270;
const Y2 = 540;

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats);
  const cards = progress(at(0), 0, 0.5);
  const zero = progress(at(2), 0.2, 0.4);
  return (
    <Stage>
      <RequestCard x={X} y={Y1} label="1 回目" time={0} timeText="" layout={1} amount={cards} />
      <RequestCard x={X} y={Y2} label="2 回目" time={0} timeText="" layout={1} amount={cards} />
      <FlagLabel x={flagX(X, 1)} y={Y1 - 24} amount={cards} />
      <FlagLabel x={flagX(X, 1)} y={Y2 - 24} amount={cards} />
      <Chip x={X + 190} y={Y1 + CARD_H + 44} text="書き込み" amount={progress(at(1), 0, 0.4)} />
      <Chip x={X + 190} y={Y2 + CARD_H + 44} text="書き込み" amount={progress(at(2), 0, 0.4)} />
      <Chip
        x={X + 480}
        y={Y2 + CARD_H + 44}
        text="読み込み 0"
        stroke={colors.red}
        color={colors.red}
        amount={zero}
      />
      <Focus
        x={X + 480 - 94}
        y={Y2 + CARD_H + 20}
        width={188}
        height={48}
        amount={progress(at(3), 0, 0.4)}
        radius={26}
      />
      <Question x={X + CARD_H * 0 + 880} y={Y2 + CARD_H / 2} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
