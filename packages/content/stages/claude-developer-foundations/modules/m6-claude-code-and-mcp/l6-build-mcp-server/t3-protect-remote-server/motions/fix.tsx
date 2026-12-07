// 文と動きの対応 (左にコード、右に図。直す: あて先の検査を足す)
// 動画の文の番号。V2 は term の文で、部品の beats には入らない。以下は部品の beats の番号。
// 0 V0 「そこで、トークンのあて先も確かめます。」3 行目 (空行) が audience の検査に書き換わり、明るくなる。
// 1 V1 「あて先が、このサーバー自身でなければ断ります。」SELF に下線。右に在庫サービス用のトークンの札。
// (V2 term「audience」)
// 2 V3 「在庫サービス用のトークンは、ここで止まります。」札の矢印がサーバーの手前で止まり、あて先に赤の ✕。
// 3 V4 「断るときは、401 を返します。」下に紫の返事の札。1 行目 HTTP/1.1 401 Unauthorized。
// 4 V5 「401 には、WWW-Authenticate ヘッダーを付けます。」返事の札に 2 行目 WWW-Authenticate: Bearer。ピンクの枠。
// 5 V6 「注文照会サーバーあてのトークンだけが、通ります。」注文照会サーバーあての札が出て、サーバーへ矢印、緑の ○。4 行目を明るくする。
//
// 主な矩形 [x, y, 幅, 高さ]: コード [40,330,976,311]、トークン [1060,200,440,130]・[1060,400,440,130]、サーバー [1620,240,260,300]、返事 [1060,650,820,150]。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { AUDIENCE_LINE, LINES } from "./lib/code";
import { Arrow, colors, progress, Stage, useBeats, useSeconds } from "./lib/kit";
import { MonoCard, ServerBox, TokenCard, Verdict } from "./lib/parts";

export default function Fix({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={330}
        width={976}
        time={time}
        fontSize={34}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[5].start, lines: [4] },
        ]}
        swaps={[{ line: 3, to: AUDIENCE_LINE, at: beats[0].start }]}
        underlines={[
          {
            line: 3,
            text: "token.audience",
            color: colors.token,
            from: beats[0].start,
            to: beats[1].start,
          },
          { line: 3, text: "SELF", color: colors.header, from: beats[1].start, to: beats[5].start },
        ]}
      />
      <ServerBox x={1620} y={270} h={300} amount={1} />
      <TokenCard x={1060} y={200} audience="在庫サービス" amount={progress(at(1), 0, 0.4)} />
      <Arrow
        from={{ x: 1516, y: 265 }}
        to={{ x: 1556, y: 265 }}
        color={colors.gray}
        amount={progress(at(2), 0, 0.4)}
      />
      <Verdict ok={false} x={1590} y={265} amount={progress(at(2), 0.3, 0.3)} />
      <MonoCard
        x={1060}
        y={650}
        w={820}
        h={150}
        fill={colors.reply}
        lines={[
          { text: "HTTP/1.1 401 Unauthorized", amount: progress(at(3), 0, 0.4) },
          { text: "WWW-Authenticate: Bearer", amount: progress(at(4), 0, 0.4) },
        ]}
        amount={progress(at(3), 0, 0.4)}
        focus={progress(at(4), 0.3, 0.3) * (1 - progress(at(5), 0, 0.3))}
      />
      <TokenCard x={1060} y={400} audience="注文照会" amount={progress(at(5), 0, 0.4)} />
      <Arrow
        from={{ x: 1516, y: 465 }}
        to={{ x: 1606, y: 465 }}
        color={colors.token}
        amount={progress(at(5), 0.4, 0.5)}
      />
      <Verdict ok x={1550} y={400} amount={progress(at(5), 0.8, 0.3)} />
    </Stage>
  );
}
