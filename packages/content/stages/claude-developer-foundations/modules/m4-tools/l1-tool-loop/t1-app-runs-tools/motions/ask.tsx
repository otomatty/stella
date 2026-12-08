// 文と動きの対応 (左に利用者、右にアプリと Claude の席)
// 0 「利用者が、注文サポートに、注文の状況を尋ねました。」スマホに青い吹き出し。
// 1 「注文のデータは、注文サポートのアプリが持っています。」机の左にアプリ (青) と注文のデータの束。
// 2 「Claude は、このデータを持っていません。」右に Claude の席。データの無い点線の札に✕。
// 3 「注文の状況を調べて、答えたいと思います。」スマホにピンク点線の吹き出し。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  ClaudeDesk,
  colors,
  Cross,
  DataStack,
  Laptop,
  Learner,
  QuestionMark,
  Slip,
  TABLE_Y,
} from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Ask({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.8, 3.0, 3.0, 1.6]);
  const time = useSeconds();
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner
            ask={progress(at(0), 0.3, 0.4)}
            askLines={["注文の状況を", "教えてください"]}
            notice={progress(at(3), 0.1, 0.5)}
            noticeLines={["注文の状況を", "調べて答えます"]}
          />
        </g>
      </Appear>
      <Appear x={1350} y={TABLE_Y} amount={progress(at(2), 0, 0.5)}>
        <ClaudeDesk time={time} reading={progress(at(2), 0.2, 0.5)} />
      </Appear>
      <Laptop
        x={1090}
        y={TABLE_Y + 8}
        amount={progress(at(1), 0, 0.5)}
        glow={progress(at(1), 0.6, 0.3)}
      />
      <DataStack x={1090} y={470} amount={progress(at(1), 0.4, 0.5)} />
      <Slip
        x={1790}
        y={380}
        width={200}
        rows={[{ text: "注文のデータ", color: colors.ink }]}
        fontSize={22}
        dashed
        amount={progress(at(2), 0.6, 0.4)}
        opacity={0.8}
      />
      <Cross x={1790} y={470} amount={progress(at(2), 1.0, 0.3)} />
      <QuestionMark x={870} y={470} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
