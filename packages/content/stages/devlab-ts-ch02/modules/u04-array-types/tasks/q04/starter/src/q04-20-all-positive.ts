// 問20 注文ごとの在庫を確認して出荷可否と不足品を返す
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. allPositive
//   引数: numbers（readonly number[]）
//   戻り値: boolean
//     すべての要素が0より大きい → true（空の配列も含む）
//     それ以外 → false
//   条件: every を使う
//   例: allPositive([1, 2, 3]) → true
//   例: allPositive([]) → true
//
// 2. shipment
//   引数: lines（readonly { name: string; stock: number; count?: number }[]）※ 注文の配列。在庫と個数は整数
//   戻り値: { ready: boolean; total: number; missing: string[] }
//     ready → 1行以上あり、全行で個数が0より大きく在庫が足りるなら true。それ以外は false
//     total → ready が true なら個数の合計。それ以外は0
//     missing → 在庫が足りないか個数が0以下の行の名前を入力順に並べた配列。該当する行がなければ []
//   条件:
//     - function で宣言する
//     - 各行の stock と count は分割代入で取り出す
//     - count が undefined なら1、0なら0を使う
//     - 全行の個数が0より大きいかは allPositive で確かめる
//     - 元の配列や各行のオブジェクトを変えない
//   例:
//     lines: [{ name: "米", stock: 2, count: 2 }, { name: "茶", stock: 1 }]
//     結果: { ready: true, total: 3, missing: [] }
//   例:
//     lines: [
//       { name: "米", stock: 2, count: 0 },
//       { name: "豆", stock: 5, count: -1 },
//       { name: "茶", stock: 0 },
//     ]
//     結果: { ready: false, total: 0, missing: ["米", "豆", "茶"] }
//   （図は Web の問題ページにあります）
//
// 復習 問14、問16、問19、02章Q01問9、02章Q02問18、02章Q03問15

export function allPositive() {}
