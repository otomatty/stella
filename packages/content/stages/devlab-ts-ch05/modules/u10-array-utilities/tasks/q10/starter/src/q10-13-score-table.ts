// 問13 名前から点数を引ける表を作る
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// 1. scoreTable
//   引数: students（readonly Student[]）
//   戻り値: { [name: string]: number }
//     名前をキーに点数を入れたオブジェクト
//   条件:
//     - 同じ名前が複数あれば最後の点数を使う
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//     ];
//     scoreTable(students) → { 山田: 80, 佐藤: 95 }
//
// 2. mergeTables
//   引数: ...groups（(readonly Student[])[]）※ 生徒の組。個数は自由
//   戻り値: { [name: string]: number }
//     全体の名前と点数をまとめたオブジェクト。組がなければ {}
//   条件:
//     - 複数の組を入力順につないで scoreTable に渡す
//     - 同じ名前が別の組にあれば後の組を優先する
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const first = [
//       { name: "空", grade: 1, score: 60 },
//       { name: "海", grade: 2, score: 90 },
//     ];
//     const second = [
//       { name: "空", grade: 1, score: 0 },
//     ];
//     mergeTables(first, second) → { 空: 0, 海: 90 }
//
// 復習 問8、問9、問12、05章Q02問1、05章Q05問18

export type Student = { name: string; grade: number; score: number };

export function scoreTable() {}
