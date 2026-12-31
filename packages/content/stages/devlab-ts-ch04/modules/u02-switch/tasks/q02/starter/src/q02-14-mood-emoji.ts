// 問14 気分を絵文字に変え、名前の後ろに添える
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. moodEmoji
//   引数: mood（"happy" | "sad" | "angry"）※ 気分
//   戻り値: "😊" | "😢" | "😠"
//     "happy" → "😊"
//     "sad" → "😢"
//     "angry" → "😠"
//   条件:
//     - function で宣言する
//     - 引数を switch で2つ以上の case に分ける
//   例: moodEmoji("sad") → "😢"
//
// 2. reaction
//   引数: name（string）
//   引数: mood（"happy" | "sad" | "angry" | null）※ 未設定なら null
//   戻り値: string
//     mood がある → 名前と moodEmoji の結果を半角空白でつなぐ
//     mood が null → 名前だけ
//   条件: 名前の前後の空白を除き、空なら "匿名" を使う
//   例: reaction(" ", "sad") → "匿名 😢"
//   例: reaction(" A ", null) → "A"
//
// 復習 問4、問6、問11、03章Q03問11、04章Q01問10

export function moodEmoji() {}
