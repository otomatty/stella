// 問14 2つの集計を合わせる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// mergeCounts
//   引数: a（{ [key: string]: number }）※ 1つ目の集計
//   引数: b（{ [key: string]: number }）※ 2つ目の集計
//   戻り値: { [key: string]: number }
//     2つの集計をまとめた新しい表
//     両方にあるキー → 2つの値の合計
//     片方だけにあるキー → その表の値
//   条件:
//     - 表に登録された項目を Object.entries で取り出す
//     - toString・constructor・__proto__ もほかのキーと同じように扱う
//     - 値や合計が0の項目も残す
//     - 元の a と b は変えない。片方が空でも新しい表を返す
//   補足:
//     - キーと値のペアから表を作るには Object.fromEntries が使える
//     - 各キーの値を0にした表を用意してから集計することもできる
//   例: mergeCounts({ a: 1, b: 2 }, { b: 3, c: 4 }) → { a: 1, b: 5, c: 4 }
//   例: mergeCounts({ p: 5, q: 2 }, { p: -5, r: 0 }) → { p: 0, q: 2, r: 0 }
//   （図は Web の問題ページにあります）
//
// 復習 問6、問7、問12、02章Q03問10

export function mergeCounts() {}
