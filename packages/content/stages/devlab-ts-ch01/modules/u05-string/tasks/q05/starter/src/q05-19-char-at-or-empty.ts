// 問19 指定した位置の文字を取り出し、IDの両端だけを見せる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. charAtOrEmpty
//   引数: text（string）
//   引数: index（number）※ 0から数える位置
//   戻り値: string
//     index が範囲内 → その位置の1文字
//     index が範囲外 → ""
//   条件: charAt を使う
//   例: charAtOrEmpty("abc", 1) → "b"
//   例: charAtOrEmpty("abc", 3) → ""
//
// 2. maskedId
//   引数: text（string）※ 英数字と空白からなるID
//   戻り値: string
//     3文字未満（空の文字列も含む） → "短すぎます"
//     3文字以上 → 両端の文字を残し、間を元と同じ文字数の "*" にしたID
//   条件:
//     - text の前後の空白を除いてから扱う
//     - 両端の文字は charAtOrEmpty で取り出す
//   例: maskedId("  Abcd9  ") → "A***9"
//   例: maskedId(" 12") → "短すぎます"
//   （図は Web の問題ページにあります）
//
// 復習 問3、問4、問15、01章Q02問4、01章Q03問20

export function charAtOrEmpty() {}
