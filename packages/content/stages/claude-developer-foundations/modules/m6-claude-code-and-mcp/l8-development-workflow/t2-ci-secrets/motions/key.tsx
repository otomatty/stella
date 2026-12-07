// 文と動きの対応 (組み立てる。左にコード 3 行、右に図。コードは全行を最初から出し、読む行だけ明るくする)
// 0 「まず、ワークフローのステップで、公式のアクションを使います。」1 行目を明るくする。右に「CI の実行」の枠と action の札。
// 1 「キーは、ANTHROPIC_API_KEY という名前で登録しておきます。」上にリポジトリのシークレットの枠。錠と紫の札 ANTHROPIC_API_KEY。
// 2 (動画では term の文「キーを預けておく場所を、シークレットと呼びます。」の次) 「ステップには、anthropic_api_key の入力で渡します。」
//    3 行目を明るくし anthropic_api_key に青の下線。CI の枠に青の札 anthropic_api_key。
// 3 「渡すときは、secrets.ANTHROPIC_API_KEY で参照します。」3 行目の式に紫の下線。紫の鍵が矢印に沿って青の札へ動く。
// 4 「ファイルに残るのは、キーの値ではなく名前だけです。」下にワークフローのファイルの札。紫の名前の札と、✕ のついた鍵。
//
// 主な矩形 [x, y, 幅, 高さ]: シークレット [1130,190,740,150]、CI の実行 [1130,470,740,200]、ファイル [1130,780,740,130]。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, colors, Cross, KeyGlyph, LockGlyph, Tag } from "./lib/parts";
import { Appear, flight, progress, Stage, useBeats, useTime } from "./lib/shared";

const LINES = [
  "- uses: anthropics/claude-code-action@v1",
  "  with:",
  "    anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}",
];
const NAME = "ANTHROPIC_API_KEY";

export default function Key({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [2.4, 2.6, 2.6, 3, 2.8]);
  const ci = progress(at(0), 0, 0.5);
  const store = progress(at(1), 0, 0.5);
  const input = progress(at(2), 0, 0.4);
  const fly = progress(at(3), 0.1, 1);
  const arc = flight({ x: 1500, y: 360 }, { x: 1500, y: 450 }, fly, 0);
  const file = progress(at(4), 0, 0.5);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={30}
        y={330}
        width={1040}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [] },
          { at: beats[2].start, lines: [2] },
          { at: beats[4].start, lines: [2] },
        ]}
        underlines={[
          { line: 2, text: "anthropic_api_key", color: colors.tool, from: beats[2].start },
          { line: 2, text: "secrets.ANTHROPIC_API_KEY", color: colors.key, from: beats[3].start },
        ]}
      />
      <Card x={1130} y={190} w={740} h={150} amount={store}>
        <text x={36} y={60} fontSize={30} fontWeight={600} fill={colors.ink}>
          リポジトリのシークレット
        </text>
      </Card>
      <Appear x={1830} y={265} amount={store}>
        <LockGlyph x={-30} y={0} />
      </Appear>
      <Tag x={1166} y={290} text={NAME} fill={colors.key} amount={store} />
      <Card x={1130} y={470} w={740} h={220} amount={ci}>
        <text x={36} y={60} fontSize={30} fontWeight={600} fill={colors.ink}>
          CI の実行
        </text>
      </Card>
      <Tag x={1166} y={580} text="claude-code-action" fill={colors.muted} amount={ci} font={26} />
      <Tag x={1166} y={645} text="anthropic_api_key" fill={colors.tool} amount={input} font={26} />
      <Arrow
        x1={1500}
        y1={345}
        x2={1500}
        y2={460}
        amount={progress(at(3), 0, 0.4)}
        color={colors.key}
      />
      {fly > 0 && fly < 1 ? <KeyGlyph x={arc.x - 40} y={arc.y} scale={0.7} /> : null}
      <Card x={1130} y={780} w={740} h={130} amount={file}>
        <text x={36} y={50} fontSize={26} fontWeight={600} fill={colors.ink}>
          ワークフローのファイル
        </text>
      </Card>
      <Tag x={1166} y={868} text={NAME} fill={colors.key} amount={file} font={26} />
      <KeyGlyph x={1680} y={845} amount={file} color={colors.muted} scale={0.8} />
      <Cross x={1800} y={845} amount={progress(at(4), 0.5, 0.4)} />
    </Stage>
  );
}
