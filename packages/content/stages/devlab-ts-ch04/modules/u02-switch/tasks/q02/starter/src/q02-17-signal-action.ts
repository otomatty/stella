// 問17 信号の指示を調べ、最初に止まる位置を探す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. signalAction
//   引数: light（"red" | "yellow" | "green"）※ 信号の色
//   戻り値: "止まれ" | "注意" | "進め"
//     "red" → "止まれ"
//     "yellow" → "注意"
//     "green" → "進め"
//   条件:
//     - function で宣言する
//     - 引数を switch で2つ以上の case に分ける
//   例: signalAction("yellow") → "注意"
//
// 2. firstStop
//   引数: lights（readonly ("red" | "yellow" | "green")[]）※ 信号の列
//   引数: careful（boolean）※ "注意" でも止まるなら true
//   戻り値: number | null
//     止まる信号がある → 最初に止まる位置（0始まり）
//     止まる信号がないか lights が空 → null
//   条件: signalAction の結果が "止まれ" か、careful が true で "注意" なら止まる
//   例: firstStop(["green", "yellow", "red"], true) → 1
//   例: firstStop(["yellow", "red"], false) → 1
//
// 復習 問4、問7、問12、03章Q02問18、04章Q01問16

export function signalAction() {}
