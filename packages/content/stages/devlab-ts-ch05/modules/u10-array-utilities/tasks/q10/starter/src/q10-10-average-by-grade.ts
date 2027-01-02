// 問10 学年ごとの平均点を求める
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// averageByGrade
//   引数: students（readonly Student[]）
//   戻り値: { [grade: string]: number }
//     学年をキーに平均点を入れたオブジェクト
//   条件:
//     - キーは学年を文字列にした値
//     - 0点の生徒も数え、小数第1位までに四捨五入する
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//       { name: "鈴木", grade: 1, score: 61 },
//     ];
//     averageByGrade(students) → { "1": 70.5, "2": 95 }
//
// 復習 問2、問9、05章Q02問13

export type Student = { name: string; grade: number; score: number };

export function averageByGrade() {}
