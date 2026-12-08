// 文と動きの対応 (左に利用者、右にアプリと Claude の席)
// 0 「アプリは、注文の状況を調べ終えました。」机の左にアプリ (青) が出る。
// 1 「結果は、出荷済みでした。」アプリの上に結果の札。
// 2 「Claude は、この結果をまだ受け取っていません。」Claude の席と、空の点線の札に✕。
// 3 「この結果を渡して、利用者への答えを作ってもらいたいと思います。」スマホにピンク点線の吹き出し。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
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
  const at = useBeats(beats, [3.0, 2.2, 3.2, 4.0, 1.6]);
  const time = useSeconds();
  return (
    <Stage>
      <Learner
        ask={1}
        askLines={["注文の状況を", "教えてください"]}
        notice={progress(at(3), 0.1, 0.5)}
        noticeLines={["注文の状況を", "お知らせします"]}
      />
      <Appear x={1350} y={TABLE_Y} amount={progress(at(2), 0, 0.5)}>
        <ClaudeDesk time={time} reading={progress(at(2), 0.2, 0.5)} />
      </Appear>
      <Laptop
        x={1090}
        y={TABLE_Y + 8}
        amount={progress(at(0), 0, 0.5)}
        glow={progress(at(0), 0.8, 0.3)}
      />
      <Slip
        x={1090}
        y={400}
        width={260}
        title="結果"
        rows={[{ text: "出荷済み", weight: 600 }]}
        fontSize={30}
        border={colors.app}
        amount={progress(at(1), 0, 0.4)}
      />
      <Slip
        x={1790}
        y={380}
        width={200}
        rows={[{ text: "結果", color: colors.ink }]}
        fontSize={26}
        dashed
        amount={progress(at(2), 0.6, 0.4)}
        opacity={0.8}
      />
      <Cross x={1790} y={470} amount={progress(at(2), 1.0, 0.3)} />
      <QuestionMark x={870} y={470} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
