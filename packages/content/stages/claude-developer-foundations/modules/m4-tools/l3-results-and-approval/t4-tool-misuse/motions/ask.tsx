// 文と動きの対応 (左に利用者、右にアプリと Claude の席)
// 0 「利用者が、名前を伝えて、注文を調べるよう頼みました。」スマホに青い吹き出し。
// 1 「Claude は、定義にない customer_name を付けて呼びました。」Claude の席が出る。呼び出しの札 (customer_name 山田) と矢印。
// 2 「アプリは、未定義の項目があると、呼び出しを拒否しました。」アプリが出る。結果の札 (拒否) が赤い点線で出る。
// 3 「同じ失敗が、何度も起きています。」スマホに赤い点線の吹き出し。
// 4 「失敗が起きないように、ツールを直したいと思います。」吹き出しがピンクの点線の別の文に替わる。
// 5 「どこを直せばよいでしょうか。」ピンクの「?」。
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
  const at = useBeats(beats, [3.8, 3.8, 4.0, 2.6, 3.8, 1.8]);
  const time = useSeconds();
  const wish = at(4) > 0.1;
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner
            ask={progress(at(0), 0.3, 0.4)}
            askLines={["山田です。", "注文を調べて"]}
            notice={progress(at(3), 0.2, 0.4)}
            noticeLines={wish ? ["正しく調べて", "ほしい"] : ["調べられ", "ません"]}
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
        width={460}
        title="Claude の呼び出し"
        titleColor={colors.claude}
        rows={[{ text: "customer_name  山田", color: colors.error }]}
        fontSize={28}
        border={colors.claude}
        amount={progress(at(1), 0.6, 0.4)}
      />
      <Arrow
        from={{ x: 1090, y: 270 }}
        to={{ x: 1090, y: 345 }}
        color={colors.claude}
        draw={progress(at(1), 1.4, 0.5)}
      />
      <Laptop x={1090} y={TABLE_Y + 8} amount={progress(at(2), 0, 0.5)} />
      <Slip
        x={1090}
        y={400}
        width={300}
        title="アプリの結果"
        rows={[{ text: "拒否", weight: 600 }]}
        fontSize={30}
        dashed
        border={colors.error}
        amount={progress(at(2), 0.5, 0.4)}
      />
      <QuestionMark x={870} y={470} amount={progress(at(5), 0, 0.4)} />
    </Stage>
  );
}
