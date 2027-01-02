// 問題
// 金額の変換と集計に使う関数を5つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. applyRule
//   引数: prices（readonly number[]）
//   引数: rule（(price: number) => number）※ 先頭から順に、各金額を1回ずつ変換する
//   戻り値: number[]
//     変換結果を入力順に並べた新しい配列。空の配列なら []
//   条件:
//     - for-of の中で rule を直接呼ぶ
//     - map と filter は使わない
//   例: applyRule([100, 200], (p) => p * 2) → [200, 400]
//
// 2. countIf
//   引数: items（readonly string[]）
//   引数: predicate（(item: string) => boolean）※ 先頭から順に、各要素を1回ずつ判定する
//   戻り値: number
//     判定が true の要素の数。なければ 0
//   条件:
//     - for-of の中で predicate を直接呼ぶ
//     - map と filter は使わない
//   例: countIf(["a", "bb", "ccc"], (s) => s.length >= 2) → 2
//
// 3. findFirst
//   引数: numbers（readonly number[]）
//   引数: predicate（(n: number) => boolean）※ 先頭から1要素ずつ判定する
//   戻り値: number | undefined
//     判定が true の最初の要素。なければ undefined
//   条件:
//     - for-of の中で predicate を直接呼び、最初の true でやめる
//     - map と filter は使わない
//   例: findFirst([1, 4, 6], (n) => n % 2 === 0) → 4
//
// 4. repeatCall
//   引数: times（number）※ 呼ぶ回数
//   引数: fn（(i: number) => void）※ 0から数えた番号を順に1回ずつ受け取る
//   戻り値: void
//   条件:
//     - for か for-of の中で fn を直接呼ぶ
//     - map と filter は使わない
//   例:
//     const seen: number[] = [];
//     repeatCall(3, (i) => {
//       seen.push(i);
//     });
//     seen → [0, 1, 2]
//
// 5. checkout
//   引数: { rule, minimum, log }（{ rule: (n: number) => number; minimum?: number; log: string[] }）※ minimum は省略すると 0
//   引数: ...baskets（(readonly number[])[]）※ カゴごとの金額の配列。個数は自由
//   戻り値: { total: number; count: number; first: number | undefined }
//     total → 変換後の金額が minimum 以上のものの合計。該当なしなら 0
//     count → 採用した金額の数。該当なしなら 0
//     first → 最初に採用した金額（0 円も含む）。該当なしなら undefined
//   条件:
//     - 引数の位置で分割代入し、省略時の値もそこに書く
//     - カゴの順、次にカゴの中の順で、applyRule で各金額を1回変換する
//     - repeatCall で変換後の全件を順に log の末尾へ足す
//     - 記録は変換後の金額を使い、採用なら "6: 採用"、除外なら "3: 除外" の形
//     - 最初の値は findFirst、採用数は countIf で求める
//   例:
//     const log: string[] = [];
//     checkout({ rule: (n) => n - 1, log }, [1, 3], [0]) → { total: 2, count: 2, first: 0 }
//     log → ["0: 採用", "2: 採用", "-1: 除外"]
//
// 復習 問7、問9、問20、05章Q03問19、05章Q04問7、05章Q05問18、05章Q06問12

export function applyRule() {}

export function countIf() {}

export function findFirst() {}

export function repeatCall() {}
