// 文と動きの対応 (左に利用者、右にアプリと Claude の席)
// 0 「利用者が、名前を伝えて、注文の状況を尋ねました。」スマホに青い吹き出し。
// 1 「Claude は、その名前を order_id に入れて、呼び出します。」Claude の席が出る。呼び出しの札 (order_id 山田) と矢印。
// 2 「注文番号ではないので、アプリは「検索失敗」と返します。」アプリが出る。結果の札 (検索失敗) が赤い点線で出る。
// 3 「Claude は、注文がないと、利用者に答えてしまいました。」スマホに赤い点線の吹き出し。
// 4 「本当は、注文番号を尋ね直してもらいたいと思います。」吹き出しがピンクの点線の別の文に替わる。
// 5 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  ClaudeDesk,
  colors,
  Laptop,
  Learner,
  QuestionMark,
  Slip,
  TABLE_Y,
} from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Ask({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.8, 4.0, 3.8, 3.8, 1.6]);
  const time = useSeconds();
  const wish = at(4) > 0.1;
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner
            ask={progress(at(0), 0.3, 0.4)}
            askLines={["山田です。", "注文の状況は？"]}
            notice={progress(at(3), 0.2, 0.4)}
            noticeLines={wish ? ["注文番号を", "尋ねてほしい"] : ["注文は", "ありません"]}
            noticeColor={wish ? colors.accent : colors.error}
          />
        </g>
      </Appear>
      <Appear x={1350} y={TABLE_Y} amount={progress(at(1), 0, 0.5)}>
        <ClaudeDesk time={time} reading={progress(at(1), 0.2, 0.5)} />
      </Appear>
      <Slip
        x={1090}
        y={130}
        width={380}
        title="Claude の呼び出し"
        titleColor={colors.claude}
        rows={[{ text: "order_id  山田" }]}
        fontSize={28}
        border={colors.claude}
        amount={progress(at(1), 0.6, 0.4)}
      />
      <Laptop x={1090} y={TABLE_Y + 8} amount={progress(at(2), 0, 0.5)} />
      <Slip
        x={1090}
        y={400}
        width={300}
        title="アプリの結果"
        rows={[{ text: "検索失敗", weight: 600 }]}
        fontSize={30}
        dashed
        border={colors.error}
        amount={progress(at(2), 0.5, 0.4)}
      />
      <Arrow
        from={{ x: 1090, y: 270 }}
        to={{ x: 1090, y: 345 }}
        color={colors.claude}
        draw={progress(at(1), 1.2, 0.5)}
      />
      <QuestionMark x={870} y={470} amount={progress(at(5), 0, 0.4)} />
    </Stage>
  );
}
