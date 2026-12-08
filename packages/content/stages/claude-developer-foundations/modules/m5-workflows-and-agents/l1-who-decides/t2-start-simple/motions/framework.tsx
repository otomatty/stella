// 文と動きの対応 (左にコード、右に図)
// 0 「呼び出しやツールのつなぎを、道具に任せる作りもあります。」1 行を明るくし、右にコード・フレームワーク・Claude の 3 枚の札と矢印。
// (用語「フレームワーク」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 1 「コードは 1 行で済み、始めやすい作りです。」コードの行を明るくし、「あなたのコード」の札をピンクの枠で囲む。
// 2 「ただし、中で作るプロンプトと応答は、コードに見えません。」フレームワークの札の中に、薄い点線の「プロンプトと応答」の札と赤の✕。
// 3 「うまく動かないときに、原因を探しにくくなります。」フレームワークの札をピンクの枠で囲む。
// 4 「まず API を直接使えば、リクエストと応答を自分で読めます。」右端に、コードから Claude へ直接向かう青の矢印と「API を直接」の札。
// 5 「フレームワークを使うときも、中の動きを理解しておきます。」フレームワークの札をピンクの枠で囲み直す。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card } from "./lib/figure";
import { Arrow, Chip, colors, Cross, Slip } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = ["const answer = await framework.run(question);"];
const X = 1420;

export default function Framework({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 3.0, 4.0, 3.6, 4.4, 4.2]);
  const time = useSeconds();
  const f3 = progress(at(3), 0.2, 0.3) * (1 - progress(at(4), 0, 0.2));
  const f5 = progress(at(5), 0.2, 0.3);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={440}
        fontSize={34}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [0] },
        ]}
      />
      <Card
        x={X}
        y={230}
        w={380}
        h={110}
        title="あなたのコード"
        color={colors.app}
        size={32}
        amount={progress(at(0), 0.2, 0.4)}
        frame={progress(at(1), 0.2, 0.3) * (1 - progress(at(2), 0, 0.2))}
      />
      <Card
        x={X}
        y={520}
        w={460}
        h={270}
        title="フレームワーク"
        color={colors.ink}
        size={34}
        amount={progress(at(0), 0.5, 0.4)}
        frame={Math.max(f3, f5)}
      />
      <Card
        x={X}
        y={810}
        w={380}
        h={110}
        title="Claude"
        color={colors.claude}
        size={34}
        amount={progress(at(0), 0.8, 0.4)}
      />
      <Arrow
        from={{ x: X, y: 295 }}
        to={{ x: X, y: 378 }}
        color={colors.ink}
        draw={progress(at(0), 0.8, 0.4)}
      />
      <Arrow
        from={{ x: X, y: 668 }}
        to={{ x: X, y: 745 }}
        color={colors.ink}
        draw={progress(at(0), 1.1, 0.4)}
      />
      <Slip
        x={X}
        y={575}
        width={380}
        rows={[{ text: "プロンプトと応答", color: colors.ink }]}
        fontSize={26}
        dashed
        amount={progress(at(2), 0.3, 0.4)}
        opacity={0.7}
      />
      <Cross x={X + 150} y={600} amount={progress(at(2), 1.0, 0.3)} />
      <g
        opacity={progress(at(4), 0.3, 0.4)}
        fill="none"
        stroke={colors.app}
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points={`${X + 200},230 1790,230 1790,810 ${X + 215},810`} />
      </g>
      <Arrow
        from={{ x: X + 260, y: 810 }}
        to={{ x: X + 195, y: 810 }}
        color={colors.app}
        draw={progress(at(4), 0.6, 0.4)}
      />
      <Appear x={1790} y={520} amount={progress(at(4), 0.8, 0.4)}>
        <Chip x={0} y={0} text="API を直接" color={colors.app} solid font={26} />
      </Appear>
    </Stage>
  );
}
