// 文と動きの対応 (左に依頼の文、右に流れ)
// 0 「依頼は、修正案を出せますか、でした。」依頼の行を明るくし、右に青い依頼の札。
// 1 「そのため Claude は、案を書いて返しました。」矢印と紫の返事の札。
// 2 「依頼の文には、手順書を直す操作がありません。」手順書へ向かう矢印に ✕ が付き、手順書の札は 15 時のまま。
// 3 (term) 「実行を期待した作業が提案で止まることを、行動不足と呼びます。」
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  Box,
  CodePane,
  Cross,
  colors,
  progress,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

export default function UnderActing({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={["配送手順書の修正案を出せますか。"]}
        x={40}
        y={420}
        width={976}
        fontSize={40}
        time={time}
        lit={[{ at: beats[0].start, lines: [0] }]}
        underlines={[
          { line: 0, text: "修正案を出せますか", color: colors.blue, from: beats[0].start },
        ]}
      />
      <Box
        x={1110}
        y={170}
        w={700}
        h={120}
        lines={["依頼: 案を出す"]}
        font={38}
        stroke={colors.blue}
        color={colors.blue}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Arrow x1={1460} y1={300} x2={1460} y2={400} amount={progress(at(1), 0, 0.4)} />
      <Box
        x={1110}
        y={410}
        w={700}
        h={120}
        lines={["返事: 修正案"]}
        font={38}
        stroke={colors.violet}
        color={colors.violet}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Arrow x1={1460} y1={540} x2={1460} y2={640} amount={progress(at(2), 0, 0.4)} />
      <Cross x={1460} y={590} amount={progress(at(2), 0.4, 0.3)} size={30} />
      <Box
        x={1110}
        y={650}
        w={700}
        h={120}
        lines={["delivery.md  15 時のまま"]}
        font={38}
        amount={progress(at(2), 0.1, 0.4)}
        focus={progress(at(2), 0.5, 0.3)}
      />
    </Stage>
  );
}
