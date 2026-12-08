// 文と動きの対応 (左に PreToolUse のコード、右に時間の軸。前の二つは薄く残す)
// 0 「フックは、ツールの実行の前に動きます。」5〜6 行目を明るくし PreToolUse に琥珀の下線。軸の「ツールの実行前」に琥珀の札 (PreToolUse)。
// 1 「決めた条件で、実行を止めることもできます。」6 行目を明るくする。琥珀の札の下に「原本の保護」。
//
// 主な矩形 [x, y, 幅, 高さ]: コード [24,300,976,330]、軸 [1180,330,700,500]。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { WhereFigure } from "./lib/where-figure";

export default function WhereHook(props: MotionProps) {
  return <WhereFigure {...props} hook />;
}
