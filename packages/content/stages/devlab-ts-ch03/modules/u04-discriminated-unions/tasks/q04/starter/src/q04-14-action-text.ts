// 問14 操作を表示し、一覧から最後のクリックを探す
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 UserAction
//   kind が "click" → x（number）、y（number）
//   kind が "key" → key（string）
//   条件: type と | で、kind で見分けられるユニオン型を書く
//
// 2. actionText
//   引数: event（UserAction）
//   戻り値: string
//     kind が "click" → x、y の順で "click(10, 20)" の形
//     kind が "key" → key を入れて "key(Enter)" の形
//   例: actionText({ kind: "key", key: "Enter" }) → "key(Enter)"
//
// 3. lastClick
//   引数: events（readonly UserAction[]）
//   戻り値: string | undefined
//     クリックがある → 最後のクリックを actionText で表示した文字列
//     クリックがない（空の配列も含む） → undefined
//   条件: キー入力は飛ばす
//   例:
//     events: [
//       { kind: "click", x: 1, y: 2 },
//       { kind: "click", x: 0, y: -3 },
//       { kind: "key", key: "a" },
//     ]
//     結果: "click(0, -3)"
//
// 復習 問1、問9、問12、02章Q06問9、03章Q03問9

// ここから下に書く
