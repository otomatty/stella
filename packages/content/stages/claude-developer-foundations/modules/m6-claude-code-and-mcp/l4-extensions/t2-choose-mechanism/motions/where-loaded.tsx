// 文と動きの対応 (左に CLAUDE.md と Skill のコード、右に時間の軸)
// 0 「CLAUDE.md は、セッションを始めるときに読み込まれます。」1〜2 行目を明るくする。軸の「セッションの開始」に青の札 (CLAUDE.md)。
// 1 「日付の書式のような、毎回の約束に向いています。」2 行目を明るくする。青の札の下に「日付の書式」。
// 2 「Skill は、頼まれたときに、本文が読み込まれます。」3〜4 行目を明るくする。軸の「頼んだとき」に紫の札 (Skill)。
// 3 「報告の手順のような、使い回す手順に向いています。」4 行目を明るくする。紫の札の下に「報告の手順」。
//
// 主な矩形 [x, y, 幅, 高さ]: コード [24,300,976,330]、軸 [1180,330,700,500]。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { WhereFigure } from "./lib/where-figure";

export default function WhereLoaded(props: MotionProps) {
  return <WhereFigure {...props} hook={false} />;
}
