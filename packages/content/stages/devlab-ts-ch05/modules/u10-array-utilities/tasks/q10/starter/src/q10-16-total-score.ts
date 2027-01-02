// 問16 点数を合計し、選んだ生徒の平均点を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// 1. totalScore
//   引数: students（readonly Student[]）
//   戻り値: number
//     全員の点数の合計。空の配列なら 0
//   条件: 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//       { name: "鈴木", grade: 1, score: 60 },
//     ];
//     totalScore(students) → 235
//
// 2. meanOf
//   引数: students（readonly Student[]）
//   引数: accept（(student: Student) => boolean）※ 生徒ごとに対象に含めるかを返す
//   戻り値: number | undefined
//     対象の生徒がいる → 合計を人数で割り、小数第1位までに四捨五入した値
//     対象の生徒がいない → undefined
//   条件:
//     - accept は生徒ごとに入力順に1回ずつ呼ぶ
//     - accept が true の生徒の点数を totalScore で合計する。0点も含める
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "空", grade: 1, score: 60 },
//       { name: "海", grade: 2, score: 90 },
//       { name: "山", grade: 1, score: 90 },
//     ];
//     meanOf(students, (s) => s.grade === 1) → 75
//
// 復習 問2、問5、問10、05章Q02問13、05章Q07問4

export type Student = { name: string; grade: number; score: number };

export function totalScore() {}
