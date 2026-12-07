// 文と動きの対応 (左に利用者、右にアプリと Claude の席)
// 0 「利用者が、今月の注文の状況を尋ねました。」スマホに青い吹き出し。
// 1 「アプリは、list_orders で注文を調べます。」アプリが出る。
// 2 「結果には、注文の全項目が、38 件ぶん入っています。」注文のデータの束と札「全項目 38 件」が出る。
// 3 「Claude が読みたいのは、注文番号と状態と、届く日だけです。」Claude の席と、読みたい項目の札が出る。
// 4 「必要な項目だけを、Claude に渡したいと思います。」束から Claude へピンクの点線の矢印。
// 5 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  ClaudeDesk,
  colors,
  DataStack,
  Chip,
  Laptop,
  Learner,
  QuestionMark,
  Slip,
  TABLE_Y,
} from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Ask({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.0, 3.8, 4.0, 3.6, 1.6]);
  const time = useSeconds();
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner ask={progress(at(0), 0.3, 0.4)} askLines={["今月の注文の", "状況は？"]} />
        </g>
      </Appear>
      <Appear x={1350} y={TABLE_Y} amount={progress(at(3), 0, 0.5)}>
        <ClaudeDesk time={time} reading={progress(at(3), 0.2, 0.5)} />
      </Appear>
      <Laptop x={1090} y={TABLE_Y + 8} amount={progress(at(1), 0, 0.5)} />
      <DataStack x={1090} y={470} amount={progress(at(2), 0, 0.5)} />
      <Chip
        x={1090}
        y={310}
        text="全項目 38 件"
        color={colors.app}
        font={26}
        amount={progress(at(2), 1.0, 0.4)}
      />
      <Slip
        x={1560}
        y={72}
        width={360}
        title="Claude が読みたい項目"
        titleColor={colors.claude}
        rows={[{ text: "注文番号" }, { text: "状態" }, { text: "届く日" }]}
        fontSize={28}
        border={colors.claude}
        amount={progress(at(3), 1.4, 0.4)}
      />
      <Arrow
        from={{ x: 1180, y: 470 }}
        to={{ x: 1440, y: 500 }}
        color={colors.accent}
        dashed
        draw={progress(at(4), 0.3, 0.6)}
      />
      <QuestionMark x={870} y={470} amount={progress(at(5), 0, 0.4)} />
    </Stage>
  );
}
