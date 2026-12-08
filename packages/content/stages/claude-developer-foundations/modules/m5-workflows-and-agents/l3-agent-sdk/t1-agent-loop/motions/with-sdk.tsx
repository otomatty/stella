// 文と動きの対応 (左にコード、右にアプリと SDK の枠)
// 0 「ループを動かす呼び出しを、コードに書きます。」5 行目を明るくし、上に「アプリ」の札、下向きの矢印と prompt の字が出る。
// (用語「query」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 1 「渡した依頼は、SDK のループが受け取ります。」橙の「SDK が回す」の枠が出る。
// 2 「ツールの実行も、結果の受け渡しも、SDK の仕事です。」枠の中に橙の 3 つの札が順に出る。
// 3 「ツールを回すループは、アプリのコードにありません。」くり返しの矢印が出る。6・7 行目を明るくする。
// 4 「for await は、届くメッセージを受け取る繰り返しです。」5 行目を明るくし for await に青の下線。枠からアプリへ上向きの矢印と message の字。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { LoopDiagram } from "./lib/loop";
import { Chip, colors, Line } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const request = {",
  '  prompt: "注文 O-42 の配送状況を調べて",',
  '  options: { allowedTools: ["Read"] },',
  "};",
  "for await (const message of query(request)) {",
  "  show(message);",
  "}",
];

export default function WithSdk({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.0, 2.8, 3.8, 3.2, 3.6]);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [4] },
          { at: beats[1].start, lines: [1, 2] },
          { at: beats[2].start, lines: [4] },
          { at: beats[3].start, lines: [4, 5, 6] },
          { at: beats[4].start, lines: [4] },
        ]}
        underlines={[
          { line: 4, text: "query", color: colors.sdk, from: beats[0].start },
          { line: 4, text: "for await", color: colors.app, from: beats[4].start },
        ]}
      />
      <Chip
        x={1460}
        y={250}
        text="アプリ"
        color={colors.app}
        solid
        font={34}
        amount={progress(at(0), 0, 0.4)}
      />
      <Line
        from={{ x: 1400, y: 310 }}
        to={{ x: 1400, y: 470 }}
        color={colors.ink}
        draw={progress(at(0), 0.4, 0.5)}
      />
      <Appear x={1330} y={390} amount={progress(at(0), 0.8, 0.3)}>
        <text textAnchor="end" fontSize={28} fill={colors.ink}>
          prompt
        </text>
      </Appear>
      <Line
        from={{ x: 1520, y: 470 }}
        to={{ x: 1520, y: 310 }}
        color={colors.app}
        draw={progress(at(4), 0.4, 0.5)}
      />
      <Appear x={1560} y={400} amount={progress(at(4), 0.8, 0.3)}>
        <text fontSize={28} fill={colors.app}>
          message
        </text>
      </Appear>
      <LoopDiagram
        color={colors.sdk}
        chips={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))}
        loopBack={progress(at(3), 0.2, 0.5)}
        frame={progress(at(1), 0, 0.4)}
        frameLabel="SDK が回す"
      />
    </Stage>
  );
}
