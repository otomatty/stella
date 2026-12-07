// 文と動きの対応 (左に利用者、右にアプリと Claude の席)
// 0 「利用者は、注文 A-1042 の、取り消し料を尋ねただけです。」スマホに青い吹き出し。アプリと注文の札が出る。
// 1 「Claude は、取り消すツールを、呼び出しました。」Claude の席が出る。tool_use の札と、ピンクの点線の矢印。
// 2 「アプリは、呼び出しを受け取ると、すぐに実行します。」アプリが光る。札から注文の札へ矢印。
// 3 「注文は取り消され、元には戻りません。」注文の札が赤くなり、「取り消し済み」が出る。
// 4 「取り消す前に、利用者の承認を取りたいと思います。」スマホにピンクの点線の吹き出し。
// 5 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  Chip,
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
  const at = useBeats(beats, [3.8, 3.2, 3.8, 3.2, 3.8, 1.6]);
  const time = useSeconds();
  const done = progress(at(3), 0.3, 0.4);
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner
            ask={progress(at(0), 0.3, 0.4)}
            askLines={["A-1042 の", "取り消し料は？"]}
            notice={progress(at(4), 0.2, 0.4)}
            noticeLines={["取り消して", "よいですか？"]}
          />
        </g>
      </Appear>
      <Appear x={1350} y={TABLE_Y} amount={progress(at(1), 0, 0.5)}>
        <ClaudeDesk time={time} reading={progress(at(1), 0.2, 0.5)} />
      </Appear>
      <Laptop
        x={1090}
        y={TABLE_Y + 8}
        amount={progress(at(0), 0.8, 0.5)}
        glow={progress(at(2), 0.2, 0.3) * (1 - progress(at(3), 0, 0.3))}
      />
      <Slip
        x={1090}
        y={340}
        width={320}
        title="注文 A-1042"
        rows={[
          {
            text: done > 0.5 ? "取り消し済み" : "受付中",
            color: done > 0.5 ? colors.error : colors.ink,
          },
        ]}
        fontSize={28}
        border={done > 0.5 ? colors.error : colors.app}
        amount={progress(at(0), 1.2, 0.4)}
      />
      <Chip
        x={1090}
        y={170}
        text="tool_use  cancel_order"
        color={colors.accent}
        font={26}
        amount={progress(at(1), 0.8, 0.4)}
      />
      <Arrow
        from={{ x: 1400, y: 290 }}
        to={{ x: 1310, y: 205 }}
        color={colors.accent}
        dashed
        draw={progress(at(1), 1.2, 0.5)}
      />
      <Arrow
        from={{ x: 1090, y: 205 }}
        to={{ x: 1090, y: 290 }}
        color={colors.ink}
        draw={progress(at(2), 0.5, 0.5)}
      />
      <QuestionMark x={870} y={470} amount={progress(at(5), 0, 0.4)} />
    </Stage>
  );
}
