// 問19 面積を合計し、横長・縦長・正方形ごとにも集計する
// 関数を2つ書く。どちらも export する。
// Box 型と Paper 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. sumArea
//   引数: items（readonly { width: number; height: number }[]）
//   戻り値: number
//     図形ごとの width × height の合計。空の配列なら0
//   条件: Box と Paper が混ざった配列も受け取る
//   例: sumArea([{ width: 2, height: 3 }, { width: 1, height: 1 }]) → 7
//
// 2. areaGroups
//   引数: shapes（readonly { width: number; height: number }[]）
//   戻り値: { wide: number; tall: number; square: number }
//     wide → 横長（幅が高さより大きい）の面積の合計
//     tall → 縦長（幅が高さより小さい）の面積の合計
//     square → 正方形（幅と高さが同じ）の面積の合計
//   条件:
//     - 幅と高ささえあれば、奥行きなどの項目があっても受け取る
//     - 各組の合計には sumArea を使う。該当する図形がなければ0
//     - 同じ図形が複数回出てきたら、その回数分を足す
//   例:
//     shapes: [{ width: 4, height: 2 }, { width: 1, height: 3 }, { width: 2, height: 2 }]
//     結果: { wide: 8, tall: 3, square: 4 }
//   例: areaGroups([]) → { wide: 0, tall: 0, square: 0 }
//   （図は Web の問題ページにあります）
//
// 復習 問12、問14、問15、02章Q01問10、02章Q04問7

export type Box = { width: number; height: number; depth: number };

export type Paper = { width: number; height: number };

export function sumArea() {}
