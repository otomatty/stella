// 問1 生徒の名前を一覧にする
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// namesOf
//   引数: students（readonly Student[]）
//   戻り値: string[]
//     名前を入力順に並べた配列。同じ名前も残し、空の配列なら []
//   条件: 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//       { name: "鈴木", grade: 1, score: 60 },
//     ];
//     namesOf(students) → ["山田", "佐藤", "鈴木"]

export type Student = { name: string; grade: number; score: number };

export function namesOf() {}
