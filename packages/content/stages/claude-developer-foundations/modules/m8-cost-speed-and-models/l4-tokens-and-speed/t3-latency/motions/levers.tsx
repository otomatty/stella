// 文と動きの対応 (左にリクエストのコード、右に待ちの棒。棒は上から重ねて増える)
// 0 「まず、いまの待ち時間を、棒で見ます。」棒の凡例と、いまの棒 (青 260・紫 440) が出る。コードは全行を見せる。
// 1 「青い部分は、最初のトークンまでです。」青の部分をピンクの枠で囲む。
// 2 「紫の部分は、そのあとの出力です。」紫の部分をピンクの枠で囲む。表示が始まる印が棒の終わりに付く。
// 3 「モデルを、速いモデルに替えます。」2 行目を haiku に書き換え、2 本目の棒が出る。
// 4 「effort も、low に下げます。」4 行目を low に書き換え、2 本目の棒が縮む。
// 5 「入力と出力のトークンが少ないほど、返事は速くなります。」5 行目を短い入力に書き換え、3 本目の棒が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Focus, colors, progress, Stage, useBeats, useSeconds } from "./lib/kit";
import { Legend, ROW_X, Row } from "./lib/rows";

const LINES = [
  "message = client.messages.create(",
  '    model="claude-opus-5-5",',
  "    max_tokens=4096,",
  '    output_config={"effort": "high"},',
  "    messages=messages,",
  ")",
];
const Y0 = 300;
const Y1 = 500;
const Y2 = 700;

export default function Levers({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const shrink = progress(at(4), 0.1, 0.7);
  const row1 = { first: 210 - 60 * shrink, end: 520 - 140 * shrink };
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={300}
        width={976}
        fontSize={36}
        time={time}
        lit={[
          { at: beats[3].start, lines: [1] },
          { at: beats[4].start, lines: [3] },
          { at: beats[5].start, lines: [4] },
        ]}
        underlines={[
          {
            line: 1,
            text: '"claude-haiku-5-5"',
            color: colors.first,
            from: beats[3].start,
            to: beats[4].start,
          },
          { line: 3, text: '"low"', color: colors.first, from: beats[4].start, to: beats[5].start },
        ]}
        swaps={[
          { line: 1, to: '    model="claude-haiku-5-5",', at: beats[3].start },
          { line: 3, to: '    output_config={"effort": "low"},', at: beats[4].start },
          { line: 4, to: "    messages=short_messages,", at: beats[5].start },
        ]}
      />
      <Legend amount={progress(at(0), 0, 0.4)} />
      <Row
        y={Y0}
        label="いまの待ち"
        first={260}
        end={700}
        amount={progress(at(0), 0.2, 0.5)}
        mark={700}
        markAmount={progress(at(2), 0.3, 0.4)}
      />
      <Focus
        x={ROW_X}
        y={Y0}
        width={260}
        height={60}
        amount={progress(at(1), 0.2, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <Focus
        x={ROW_X + 260}
        y={Y0}
        width={440}
        height={60}
        amount={progress(at(2), 0.2, 0.3) * (1 - progress(at(3), 0, 0.3))}
      />
      <Row
        y={Y1}
        label={at(4) < 0 ? "速いモデル" : "速いモデルと低い effort"}
        first={row1.first}
        end={row1.end}
        amount={progress(at(3), 0.3, 0.5)}
        mark={row1.end}
        markAmount={progress(at(3), 0.3, 0.5)}
      />
      <Row
        y={Y2}
        label="入力と出力も短く"
        first={110}
        end={300}
        amount={progress(at(5), 0.3, 0.5)}
        mark={300}
        markAmount={progress(at(5), 0.3, 0.5)}
      />
    </Stage>
  );
}
