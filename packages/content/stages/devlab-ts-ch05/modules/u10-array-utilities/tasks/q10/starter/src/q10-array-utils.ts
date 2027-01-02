// 問題
// 生徒を集計する関数を6つ export し、このファイルの中だけで使う関数を2つ（export は不要）書く。
// Student 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. groupBy
//   引数: students（readonly Student[]）
//   引数: keyFn（(student: Student) => string）※ 生徒ごとに組のキーを返す
//   戻り値: { [key: string]: Student[] }
//     keyFn が返した文字列ごとに、生徒をまとめたオブジェクト
//   条件:
//     - 各組の生徒は入力順に並べ、文字列のキーも最初に出た順に追加する
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//       { name: "鈴木", grade: 1, score: 60 },
//     ];
//     groupBy(students, (s) => s.grade + "年") → { "1年": [students[0], students[2]], "2年": [students[1]] }
//
// 2. countBy
//   引数: students（readonly Student[]）
//   引数: keyFn（(student: Student) => string）※ 生徒ごとに集計のキーを返す
//   戻り値: { [key: string]: number }
//     keyFn が返した文字列ごとの人数を入れたオブジェクト。空の配列なら {}
//   条件: 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//       { name: "鈴木", grade: 1, score: 60 },
//     ];
//     countBy(students, (s) => String(s.grade)) → { "1": 2, "2": 1 }
//
// 3. partition
//   引数: students（readonly Student[]）
//   引数: predicate（(student: Student) => boolean）※ 生徒ごとにどちらに分けるかを返す
//   戻り値: [Student[], Student[]]
//     1つ目 → predicate が true の生徒の配列
//     2つ目 → predicate が false の生徒の配列
//   条件:
//     - どちらの配列も入力順に並べる
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "鈴木", grade: 1, score: 60 },
//     ];
//     partition(students, (s) => s.score >= 70) → [[students[0]], [students[1]]]
//
// 4. topN
//   引数: students（readonly Student[]）
//   引数: n（number）※ 選ぶ人数
//   戻り値: Student[]
//     n が 0 以下 → []
//     n が人数より多い → 全員を点数の高い順に並べた配列
//     それ以外 → 点数の高い順に n 人を並べた配列
//   条件:
//     - 同じ点数なら元の順を保つ
//     - clamp で n を 0以上、生徒の人数以下に収める
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//     ];
//     topN(students, 1) → [students[1]]
//     topN(students, -1) → []
//
// 5. averageBy
//   引数: students（readonly Student[]）
//   引数: keyFn（(student: Student) => string）※ 生徒ごとに集計のキーを返す
//   戻り値: { [key: string]: number }
//     keyFn が返した文字列ごとの平均点を入れたオブジェクト
//   条件:
//     - 点数の合計は sumAll で求め、平均は小数第1位までに四捨五入する
//     - 元の配列や生徒のオブジェクトは変更しない
//   補足: 組分けには groupBy が使える
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//       { name: "鈴木", grade: 1, score: 61 },
//     ];
//     averageBy(students, (s) => String(s.grade)) → { "1": 70.5, "2": 95 }
//
// 6. gradeReport
//   引数: students（readonly Student[]）
//   引数: selected（(student: Student) => boolean）※ 生徒ごとに集計の対象かを返す
//   引数: n（number）※ 上位から選ぶ人数
//   戻り値: { count: { [key: string]: number }; mean: { [key: string]: number }; top: string[]; skipped: number }
//     count → countBy で求めた対象者の学年別人数。対象者がいなければ {}
//     mean → averageBy で求めた対象者の学年別平均点。対象者がいなければ {}
//     top → topN で選んだ対象者全体の上位 n 人の名前。対象者がいなければ []
//     skipped → selected が false だった生徒の人数
//   条件:
//     - partition で対象の生徒を選び、学年別の集計では学年を文字列にした値をキーにする
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "空", grade: 1, score: 60 },
//       { name: "海", grade: 2, score: 90 },
//       { name: "山", grade: 1, score: 90 },
//     ];
//     const report = gradeReport(students, (s) => s.score >= 70, 1);
//     report → { count: { "1": 1, "2": 1 }, mean: { "1": 90, "2": 90 }, top: ["海"], skipped: 1 }
//
// 7. clamp
//   引数: value（number）※ 範囲に収める値
//   引数: min（number）※ 下限
//   引数: max（number）※ 上限
//   戻り値: number
//     min が max より大きい → Error を投げる（メッセージは自由）
//     value が min 未満 → min
//     value が max を超える → max
//     それ以外 → value をそのまま返す
//   条件:
//     - 上から順に確かめる
//     - export は不要。topN で使う
//   例: clamp(-1, 0, 3) → 0
//
// 8. sumAll
//   引数: ...numbers（number[]）※ 合計する数値。個数は自由
//   戻り値: number
//     すべての数値の合計。引数がなければ 0
//   条件: export は不要。averageBy で使う
//   例: sumAll(1, 2, 3) → 6
//
// 復習 問10、問12、問20、05章Q02問13、05章Q03問19、05章Q07問17、05章Q09問17

function clamp() {}

function sumAll() {}

export type Student = { name: string; grade: number; score: number };

export function groupBy() {}

export function countBy() {}

export function partition() {}

export function topN() {}

export function averageBy() {}
