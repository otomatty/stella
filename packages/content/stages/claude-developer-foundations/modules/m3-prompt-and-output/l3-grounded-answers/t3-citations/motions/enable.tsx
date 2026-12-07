// 文と動きの対応 (左にコード、右に図。コードの枠は [60,330,940,~380]、1 行 51px)
// 0 「規約を送る文書ブロックに、citations を足します。」5 行目を明るくし、citations に紫の下線。規約のシートが出る。
// 1 「enabled を true にすると、引用が有効になります。」enabled に紫の下線。シートに紫の札「引用 ON」が付く。
// (引用の機能を呼ぶ文は用語の表示で、部品の文には数えない。青の答えのカードと橙の札「出典の位置」は 1 の文の終わりごろに出る)
// 2 「資料を複数送るときは、すべてそろえて有効にします。」下にもう 1 冊のシートが出て、紫の札「引用 ON」が付く。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, Pill, Sheet } from "./lib/kit";
import { clauses } from "./lib/clauses";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "{",
  '  "type": "document",',
  '  "source": { ... },',
  '  "title": "返品規約",',
  '  "citations": { "enabled": true }',
  "}",
];

export default function Enable({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.8, 4.0, 3.0]);
  return (
    <Stage>
      <text x={60} y={300} fontSize={26} fill={colors.ink}>
        文書ブロック
      </text>
      <CodePane
        lines={code}
        x={60}
        y={330}
        width={940}
        fontSize={36}
        time={time}
        lit={[
          { at: beats[0].start, lines: [4] },
          { at: beats[2].start, lines: [0, 1, 2, 3, 4, 5] },
        ]}
        underlines={[
          { line: 4, text: '"citations"', color: colors.violet, from: beats[0].start + 0.5 },
          { line: 4, text: '"enabled"', color: colors.violet, from: beats[1].start + 0.5 },
        ]}
      />
      <Appear x={1440} y={290} amount={progress(at(0), 0.2, 0.45)}>
        <Sheet width={780} title="返品規約" rows={clauses.slice(0, 3).map((text) => ({ text }))} />
      </Appear>
      <Appear x={1660} y={170} amount={progress(at(1), 0.4, 0.4)}>
        <Pill text="引用 ON" color={colors.violet} mono={false} />
      </Appear>
      <Appear x={1440} y={520} amount={progress(at(1), 1.6, 0.45)}>
        <Card
          width={400}
          lines={["30 日以内です"]}
          font={32}
          fill={colors.blue}
          textColor="white"
        />
      </Appear>
      <Appear x={1300} y={600} amount={progress(at(1), 2.2, 0.4)}>
        <Pill text="出典の位置" color={colors.amber} mono={false} />
      </Appear>
      <Appear x={1440} y={800} amount={progress(at(2), 0, 0.45)}>
        <Sheet width={780} title="返品の手引き" rows={[{ text: "第 1 章 返品の流れ" }]} />
      </Appear>
      <Appear x={1660} y={750} amount={progress(at(2), 0.4, 0.4)}>
        <Pill text="引用 ON" color={colors.violet} mono={false} />
      </Appear>
    </Stage>
  );
}
