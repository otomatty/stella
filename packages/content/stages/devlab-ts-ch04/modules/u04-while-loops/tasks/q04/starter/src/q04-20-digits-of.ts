// 問20 整数を桁に分け、桁の合計を集計する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. digitsOf
//   引数: n（number）※ 0以上の整数
//   戻り値: number[]
//     上の桁から順に数字を並べた配列。n が 0 なら [0]
//   条件: function で宣言し、do-while で繰り返す
//   例: digitsOf(305) → [3, 0, 5]
//
// 2. digitReport
//   引数: values（readonly number[]）※ 整数の配列
//   戻り値: { count: number; total: number; labels: string[] }
//     count → 処理した正の整数の件数
//     total → 処理した整数それぞれの桁の和を足した値
//     labels → 各整数の桁の和をラベルにした配列（入力順）
//     処理した整数がなければ count と total は 0、labels は []
//   条件:
//     - 先頭から読み、負の数で break し、0 は continue で飛ばす
//     - digitsOf で取り出した数字を足して、桁の和を求める
//     - 和が 1〜5 なら "I"、"II"、"III"、"IV"、"V"、ほかは "-" にする
//   例:
//     values: [10, 0, 12, 40, 99, -1, 5]
//     結果: { count: 4, total: 26, labels: ["I", "III", "IV", "-"] }
//   例: digitReport([-2, 2]) → { count: 0, total: 0, labels: [] }
//
// 復習 問10、問11、問14、04章Q01問7、04章Q02問8、04章Q03問15

export function digitsOf() {}
