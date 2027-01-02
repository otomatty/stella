// 問題
// 配列の区切りや重複、九九を扱う関数を4つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. chunk
//   引数: items（readonly number[]）
//   引数: size（number）※ 1区切りの要素数。整数
//   戻り値: number[][]
//     size が 1 未満 → Error を投げる（メッセージは自由）
//     それ以外 → size 個ずつに区切った配列。最後の区切りは短くてもよい
//     items が空で size が 1 以上なら []
//   条件:
//     - function で宣言し、for か for-of で繰り返す
//     - map、filter、reduce、forEach は使わない
//   例: chunk([1, 2, 3, 4, 5], 2) → [[1, 2], [3, 4], [5]]
//   例: chunk([1], 0) → Error を投げる
//
// 2. findFirstDuplicate
//   引数: items（readonly string[]）
//   戻り値: string | undefined
//     重複がある → 2回目の登場がいちばん早い要素
//     重複がない → undefined
//   条件:
//     - function で宣言し、for か for-of で繰り返す
//     - map、filter、reduce、forEach は使わない
//   例: findFirstDuplicate(["a", "b", "c", "b", "a"]) → "b"
//
// 3. multiplicationTable
//   引数: n（number）※ 九九の段
//   戻り値: string[]
//     n に 1 から 9 を掛けた式を "3 × 1 = 3" の形で順に並べた配列
//   条件:
//     - function で宣言し、for か for-of で繰り返す
//     - map、filter、reduce、forEach は使わない
//   例:
//     n: 2
//     結果: [
//       "2 × 1 = 2", "2 × 2 = 4", "2 × 3 = 6", "2 × 4 = 8", "2 × 5 = 10",
//       "2 × 6 = 12", "2 × 7 = 14", "2 × 8 = 16", "2 × 9 = 18",
//     ]
//
// 4. pageReport
//   引数: items（readonly number[]）
//   引数: size（number）※ 1ページの要素数。正の整数
//   戻り値: { totals: number[]; duplicate: string | undefined }
//     totals → 各ページの合計をページ順に並べた配列。ページがなければ []
//     duplicate → 2回目の登場がいちばん早い合計の文字列。重複がなければ undefined
//   条件:
//     - chunk でページに分ける
//     - 合計を文字列に変換して findFirstDuplicate に渡す
//     - 入力は変更しない
//   例: pageReport(Object.freeze([2, 1, 4, -1, 4]), 2) → { totals: [3, 3, 4], duplicate: "3" }
//
// 復習 問16、問19、問20、04章Q01問11、04章Q02問20

export function chunk() {}

export function findFirstDuplicate() {}

export function multiplicationTable() {}
