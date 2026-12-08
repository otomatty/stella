// 文と動きの対応 (左にコード、右に図。コードは 4 行の枠の中で書き換える)
// 0 「画面に出す文字は、応答から取り出します。」1 行目を明るくし text に紫の下線。応答の札と content の紫の札が出る。
// 1 「取り出した文字は、そのまま画面に出します。」2 行目を明るくし text に紫の下線 (1 行目の下線は消す)。
//    紫の札が画面の札へ移り、緑の「完了」が付く。
// 2 「応答には、止まった理由も入っています。」コードは全行を薄くする。応答の札に stop_reason の行 (値の枠は空)。
// 3 「この応答では、値が max_tokens です。」値の青い札が入る。
// 4 「出力の上限に届いて止まった、という意味です。」値の下に小さな説明の札。
// 5 「この応答を、途中で切れた応答と呼びます。」(term。部品の beats には入らない) 4 の文の終わりから、応答の札の右上にピンクの縁の札。
// 以下の番号は、動画の文の番号 (部品の beats は 5 の分だけ 1 つ少ない)。
// 6 「いまのコードは、この理由を見ていません。」1・2 行目を明るくする。stop_reason の行が薄くなり、「未使用」の札。
// 7 「そのため、切れた文でも「完了」と表示されます。」画面の「完了」をピンクの枠で囲む。
// 8 「まず、止まった理由が max_tokens かを調べます。」2 行目を if の行に書き換え、stop_reason に青の下線。
//    stop_reason の行が元の濃さに戻り、値をピンクの枠で囲む。
// 9 「そうなら、途中だと分かる表示にします。」3 行目に showCutOff を書き足す。画面の札が「途中まで」に替わる。
// 10 「それ以外のときは、これまでどおり出します。」4 行目に else の行を書き足す。
// 11 「これで、切れた応答は「途中まで」と表示されます。」3 行目を明るくし、「途中まで」をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors } from "./lib/parts";
import {
  CHIP,
  CONTENT_ROW,
  ResponseCard,
  SCREEN_CHIP,
  ScreenCard,
  SmallTag,
  TextChip,
} from "./lib/response-parts";
import { flight, progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

const LINES = ["const text = textOf(response);", "showAnswer(text);", "", ""];

export default function ReadAndFix({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const fly = progress(at(1), 0.05, 0.9);
  const chipFrom = { x: CHIP.x, y: CONTENT_ROW.y - CHIP.h / 2 };
  const chipTo = { x: SCREEN_CHIP.x, y: SCREEN_CHIP.y };
  const arc = flight(chipFrom, chipTo, fly, 40);
  const landed = fly >= 1;
  const reasonFocus = progress(at(7), 0.3, 0.3) * (1 - progress(at(8), 0, 0.3));
  const reasonDim = progress(at(5), 0, 0.4) * (1 - progress(at(7), 0, 0.4));
  const unused = progress(at(5), 0, 0.4) * (1 - progress(at(7), 0, 0.3));
  const cutNow = progress(at(8), 0.2, 0.45);
  const screenFocus = Math.max(
    progress(at(6), 0, 0.4) * (1 - progress(at(7), 0, 0.2)),
    progress(at(10), 0, 0.4),
  );
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [] },
          { at: beats[5].start, lines: [0, 1] },
          { at: beats[7].start, lines: [1] },
          { at: beats[8].start, lines: [2] },
          { at: beats[9].start, lines: [3] },
          { at: beats[10].start, lines: [2] },
        ]}
        underlines={[
          { line: 0, text: "text", color: colors.text, from: beats[0].start, to: beats[1].start },
          { line: 1, text: "text", color: colors.text, from: beats[1].start, to: beats[2].start },
          {
            line: 1,
            text: "response.stop_reason",
            color: colors.reason,
            from: beats[7].start,
            to: beats[8].start,
          },
          { line: 2, text: "text", color: colors.text, from: beats[8].start, to: beats[9].start },
          { line: 3, text: "text", color: colors.text, from: beats[9].start, to: beats[10].start },
        ]}
        swaps={[
          { line: 1, to: 'if (response.stop_reason === "max_tokens") {', at: beats[7].start },
          { line: 2, to: "  showCutOff(text);", at: beats[8].start },
          { line: 3, to: "} else { showAnswer(text); }", at: beats[9].start },
        ]}
      />
      <ResponseCard
        amount={progress(at(0), 0, 0.45)}
        content={progress(at(0), 0.1, 0.4)}
        reasonKey={progress(at(2), 0, 0.4)}
        reasonValue={progress(at(3), 0, 0.4)}
        reasonDim={reasonDim}
        reasonFocus={Math.max(
          progress(at(3), 0.2, 0.3) * (1 - progress(at(4), 0, 0.3)),
          reasonFocus,
        )}
        header={progress(at(4), beats[4].end - beats[4].start + 0.3, 0.4)}
      />
      <SmallTag x={1445} y={472} text="出力の上限に届いた" amount={progress(at(4), 0, 0.4)} />
      <SmallTag
        x={1760}
        y={412}
        text="未使用"
        fill={colors.accent}
        color="white"
        stroke={colors.accent}
        amount={unused}
      />
      <ScreenCard
        amount={progress(at(1), 0.3, 0.5)}
        chip={landed ? 1 : 0}
        done={progress(at(1), 0.95, 0.4)}
        cut={cutNow}
        focus={screenFocus}
      />
      {!landed && fly > 0 ? (
        <g transform={`translate(${arc.x} ${arc.y})`}>
          <TextChip x={0} y={0} />
        </g>
      ) : null}
    </Stage>
  );
}
