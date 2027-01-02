// 問17 最低点と最高点を調べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// 1. scoreRange
//   引数: students（readonly Student[]）
//   戻り値: [number, number]
//     生徒がいる → [最低点, 最高点]
//     空の配列 → Error を投げる（メッセージは自由）
//   条件: 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//       { name: "鈴木", grade: 1, score: 60 },
//     ];
//     scoreRange(students) → [60, 95]
//   例: scoreRange([]) → Error を投げる
//
// 2. rangeByGrade
//   引数: grade（number）※ 対象の学年
//   引数: ...groups（(readonly Student[])[]）※ 生徒の組。個数は自由
//   戻り値: [number, number] | undefined
//     指定学年の生徒がいる → [最低点, 最高点]。1人なら両方がその生徒の点数
//     指定学年の生徒がいない → undefined
//   条件:
//     - 複数の組から指定学年の生徒だけを集め、該当者がいれば scoreRange を使う
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const first = [
//       { name: "空", grade: 1, score: 60 },
//       { name: "海", grade: 2, score: 90 },
//     ];
//     const second = [
//       { name: "山", grade: 1, score: 90 },
//     ];
//     rangeByGrade(1, first, second) → [60, 90]
//
// 復習 問3、問4、問8、05章Q03問19、05章Q05問18

export type Student = { name: string; grade: number; score: number };

export function scoreRange() {}
