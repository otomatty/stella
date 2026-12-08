// 文と動きの対応 (左にコード、右に図。失敗: 在庫サービス用のトークンが通ってしまう)
// 0 「受付アプリは、Authorization ヘッダーにトークンを入れて送ります。」0 行目を明るくし、右上に青のヘッダーの札 (Authorization の行)。
// 1 「いまのサーバーは、発行元と期限だけを確かめています。」1・2 行目を明るくする。
// 2 「受付アプリが送ってきたのは、在庫サービス用のトークンです。」トークンの札が出て、あて先の行が「在庫サービス」。ピンクの枠で囲む。
// 3 「発行元は、同じです。」札の発行元の行に緑の ○。1 行目を明るくする。
// 4 「期限も、切れていません。」札の期限の行に緑の ○。2 行目を明るくする。
// 5 「注文照会サーバーあてではないのに、通ってしまいます。」4 行目を明るくし、サーバーへ矢印が伸びて赤の「通ってしまう」の札。
//
// 主な矩形 [x, y, 幅, 高さ]: コード [40,330,976,311]、ヘッダーの札 [1060,190,820,84]、トークン [1060,340,440,290]、サーバー [1620,380,260,230]。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import { RED } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, progress, Stage, Tag, useBeats, useSeconds } from "./lib/kit";
import { LINES } from "./lib/code";
import { MonoCard, ServerBox, TokenCard } from "./lib/parts";

export default function Miss({ beats }: MotionProps) {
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
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1, 2] },
          { at: beats[2].start, lines: [0] },
          { at: beats[3].start, lines: [1] },
          { at: beats[4].start, lines: [2] },
          { at: beats[5].start, lines: [4] },
        ]}
      />
      <MonoCard
        x={1060}
        y={190}
        w={820}
        fill={colors.header}
        lines={[{ text: "Authorization: Bearer <access-token>" }]}
        amount={progress(at(0), 0, 0.4)}
        focus={progress(at(0), 0.4, 0.3) * (1 - progress(at(1), 0, 0.3))}
      />
      <TokenCard
        x={1060}
        y={340}
        full
        audience="在庫サービス"
        amount={progress(at(2), 0, 0.4)}
        focusAudience={progress(at(2), 0.3, 0.3) * (1 - progress(at(3), 0, 0.3))}
        issuer={progress(at(3), 0, 0.3)}
        expiry={progress(at(4), 0, 0.3)}
      />
      <ServerBox x={1620} y={380} amount={progress(at(1), 0, 0.4)} />
      <Arrow
        from={{ x: 1516, y: 495 }}
        to={{ x: 1606, y: 495 }}
        color={colors.token}
        amount={progress(at(5), 0, 0.5)}
      />
      <Tag
        x={1750}
        y={680}
        w={250}
        fill={RED}
        text="通ってしまう"
        amount={progress(at(5), 0.3, 0.4)}
      />
    </Stage>
  );
}
