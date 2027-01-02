// 問18 同じ値を並べ、連番付きの座席ラベルを作る
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. repeatItem
//   引数: item（string）※ 並べる値
//   引数: times（number）※ 並べる個数
//   戻り値: string[]
//     item を times 個並べた配列。times が0なら []
//   例: repeatItem("x", 3) → ["x", "x", "x"]
//   例: repeatItem("x", 0) → []
//
// 2. seatLabels
//   引数: row（string）※ 列名
//   引数: count（number）※ 座席数。0以上の整数
//   引数: options（{ start?: number }）※ start は開始番号。0以上の整数
//   戻り値: string[]
//     前後の空白を除いた列名が空 → Error を投げる（メッセージは自由）
//     列名が空でなく count が0 → []
//     それ以外 → "B-1" の形のラベルを番号順に並べた配列
//   条件:
//     - 列名の前後の空白を除き、英字を大文字にする
//     - 整えた列名は repeatItem で count 個並べる
//     - start から1ずつ増やした番号を付ける。undefined なら1から始める
//   例: seatLabels(" b ", 3, {}) → ["B-1", "B-2", "B-3"]
//   例: seatLabels("a", 2, { start: 0 }) → ["A-0", "A-1"]
//   （図は Web の問題ページにあります）
//
// 復習 問8、問11、問17、01章Q05問9、02章Q02問6

export function repeatItem() {}
