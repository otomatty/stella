// 問5 プランごとの人数上限を調べ、招待できるかを返す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. planLimit
//   引数: plan（"free" | "pro" | "team"）
//   戻り値: number
//     "free" → 1
//     "pro" → 10
//     "team" → 100
//   条件:
//     - function で宣言する
//     - 引数を switch で2つ以上の case に分ける
//   例: planLimit("pro") → 10
//
// 2. canInvite
//   引数: plan（"free" | "pro" | "team"）
//   引数: current（number）※ 現在の人数。0以上の整数
//   引数: add（number）※ 追加人数
//   戻り値: boolean
//     add が1以上で、追加後の人数が planLimit の上限以下 → true
//     それ以外 → false
//   例: canInvite("free", 0, 1) → true
//   例: canInvite("team", 5, 0) → false
//
// 復習 問3、問4、03章Q01問14、04章Q01問5

export function planLimit() {}
