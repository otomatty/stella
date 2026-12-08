// 文と動きの対応 (左にコード、右に図。コードの枠は [24,300,976,272]、1 行 54px)
// 0 「画面のコードで、Claude を呼ぶ準備をしています。」0 行目を明るくする。図に、青い窓 (利用者のブラウザー) と Claude が出る。
// 1 「そこに、キーを直接書いています。」1 行目を明るくし、apiKey に琥珀色の下線。窓の中に琥珀色のキーの札が出る。
// 2 「この設定で、ブラウザーから直接呼べるようになります。」2 行目を明るくする。窓から Claude へ矢印。
// 3 「ただし、画面のコードは、利用者のブラウザーに届きます。」窓にピンクの枠。
// 4 「画面を開いた人は、だれでもそのコードを読めます。」下の「画面を開いた人」の札から、キーの札へ矢印。
// 5 「キーを使われると、その費用は、こちらにかかります。」「画面を開いた人」から Claude へ破線の矢印と「費用はこちら」の札。
// 6 「画面のコードに、キーを置いてはいけません。」1 行目を明るくし、キーの札の右に赤い ✕。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 窓 [1050,230,460,500]、キーの札 中心 [1280,500]、Claude 中心 [1740,480]、人の札 中心 [1280,860]
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { badCode } from "./lib/quiz-data";
import {
  Arr,
  ClaudeBox,
  Chip,
  colors,
  Cross,
  KeyTag,
  keyTagWidth,
  Label,
  progress,
  Ring,
  Stage,
  useBeats,
  useSeconds,
  Win,
} from "./lib/kit";

const WIN = { x: 1280, y: 480, w: 460, h: 500 };

export default function Fail({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.2, 2.0, 2.6, 2.6, 2.4, 2.6, 2.2]);
  const keyY = WIN.y + 26;
  const tagW = keyTagWidth(26);
  return (
    <Stage>
      <CodePane
        lines={badCode}
        x={24}
        y={320}
        width={976}
        fontSize={42}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [0, 1, 2, 3] },
          { at: beats[6].start, lines: [1] },
        ]}
        underlines={[{ line: 1, text: "apiKey", color: colors.amber, from: beats[1].start }]}
      />
      <Win
        x={WIN.x}
        y={WIN.y}
        w={WIN.w}
        h={WIN.h}
        title="利用者のブラウザー"
        color={colors.blue}
        amount={progress(at(0), 0, 0.5)}
      >
        <Label x={0} y={-150} text="ページのコード" font={28} color={colors.muted} />
        <rect x={-170} y={-100} width={340} height={44} rx={8} fill={colors.gray} />
        <rect x={-170} y={-30} width={260} height={44} rx={8} fill={colors.gray} />
      </Win>
      <KeyTag x={WIN.x} y={keyY + 60} color={colors.amber} amount={progress(at(1), 0.2, 0.4)} />
      <ClaudeBox x={1740} y={440} size={200} amount={progress(at(0), 0.3, 0.5)} />
      <Arr
        x1={WIN.x + WIN.w / 2 + 10}
        y1={WIN.y}
        x2={1640}
        y2={WIN.y}
        amount={progress(at(2), 0.2, 0.5)}
      />
      <Ring
        x={WIN.x}
        y={WIN.y}
        w={WIN.w + 24}
        h={WIN.h + 24}
        r={26}
        amount={progress(at(3), 0, 0.3) * (1 - progress(at(4), 0, 0.2))}
      />
      <Chip
        x={WIN.x}
        y={860}
        text="画面を開いた人"
        color={colors.blue}
        amount={progress(at(4), 0, 0.4)}
      />
      <Arr
        x1={WIN.x}
        y1={810}
        x2={WIN.x}
        y2={keyY + 60 + 50}
        color={colors.accent}
        amount={progress(at(4), 0.4, 0.6)}
      />
      <Arr
        x1={WIN.x + 150}
        y1={850}
        x2={1700}
        y2={610}
        color={colors.amber}
        dashed
        amount={progress(at(5), 0, 0.6)}
      />
      <Chip
        x={1760}
        y={740}
        text="費用はこちら"
        color={colors.accent}
        amount={progress(at(5), 0.5, 0.4)}
      />
      <Cross x={WIN.x + tagW / 2 + 40} y={keyY + 60} s={1.4} amount={progress(at(6), 0, 0.3)} />
    </Stage>
  );
}
