// 問7 点数の高い順に順位と名前を表示する
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// rankLabels
//   引数: students（readonly Student[]）
//   戻り値: string[]
//     点数の高い順に "1位 佐藤"、"2位 山田" の形で並べた配列
//   条件:
//     - 同じ点数の生徒は元の順を保ち、順位の番号は1人ごとに1増やす
//     - 元の配列や生徒のオブジェクトは変更しない
//     - sort を使う場合は、配列をコピーしてから並べ替える
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//       { name: "高橋", grade: 2, score: 80 },
//     ];
//     rankLabels(students) → ["1位 佐藤", "2位 山田", "3位 高橋"]
//
// 復習 問1、問6、05章Q01問17

export type Student = { name: string; grade: number; score: number };

export function rankLabels() {}
