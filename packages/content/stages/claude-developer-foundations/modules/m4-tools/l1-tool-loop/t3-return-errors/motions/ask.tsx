// 文と動きの対応 (左に利用者、右にアプリと Claude の席)
// 0 「利用者が、注文番号を伝えて、状況を尋ねました。」スマホに青い吹き出し。
// 1 「アプリが調べても、その注文は見つかりません。」アプリが出る。上に点線の札 (該当なし) と✕。
// 2 「Claude は、呼び出しの結果を待っています。」Claude の席が出る。
// 3 「見つからなかったことを、Claude に伝えたいと思います。」アプリから Claude へピンクの点線の矢印。
// 4 「Claude から、利用者に番号の確認を頼んでもらいたいと思います。」スマホにピンク点線の吹き出し。
// 5 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  ClaudeDesk,
  colors,
  Cross,
  Laptop,
  Learner,
  QuestionMark,
  Slip,
  TABLE_Y,
} from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Ask({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.6, 3.0, 3.4, 3.8, 1.6]);
  const time = useSeconds();
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner
            ask={progress(at(0), 0.3, 0.4)}
            askLines={["注文 A-9999 の", "状況は？"]}
            notice={progress(at(4), 0.1, 0.5)}
            noticeLines={["注文番号を", "ご確認ください"]}
          />
        </g>
      </Appear>
      <Appear x={1350} y={TABLE_Y} amount={progress(at(2), 0, 0.5)}>
        <ClaudeDesk time={time} reading={progress(at(2), 0.2, 0.5)} />
      </Appear>
      <Laptop x={1090} y={TABLE_Y + 8} amount={progress(at(1), 0, 0.5)} />
      <Slip
        x={1090}
        y={430}
        width={260}
        title="調べた結果"
        rows={[{ text: "該当なし", weight: 600 }]}
        fontSize={30}
        dashed
        border={colors.error}
        amount={progress(at(1), 0.5, 0.4)}
      />
      <Cross x={1090} y={540} amount={progress(at(1), 1.0, 0.3)} />
      <Arrow
        from={{ x: 1250, y: 470 }}
        to={{ x: 1440, y: 470 }}
        color={colors.accent}
        dashed
        draw={progress(at(3), 0.4, 0.6)}
      />
      <QuestionMark x={870} y={470} amount={progress(at(5), 0, 0.4)} />
    </Stage>
  );
}
