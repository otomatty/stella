// 問11 生徒を合格と不合格に分ける
// 関数を2つ書く。どちらも export し、必須の引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// 1. splitByPass
//   引数: students（readonly Student[]）
//   引数: border（number）※ 合格点
//   戻り値: [Student[], Student[]]
//     1つ目 → border 点以上の生徒の配列
//     2つ目 → それ以外の生徒の配列
//   条件:
//     - どちらの配列も入力順。該当者がいない側は []
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "鈴木", grade: 1, score: 60 },
//     ];
//     splitByPass(students, 70) → [[students[0]], [students[1]]]
//
// 2. passList
//   引数: students（readonly Student[]）
//   引数: border（number）※ 合格点。省略すると 60
//   戻り値: { yes: string[]; no: string[] }
//     yes → 合格者の名前を入力順に並べた配列
//     no → 不合格者の名前を入力順に並べた配列
//   条件:
//     - splitByPass で分ける。該当者がいない側は []
//     - 省略時の値は border = 60 のように引数に書き、型注釈は付けない
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "空", grade: 1, score: 60 },
//       { name: "海", grade: 2, score: 90 },
//       { name: "山", grade: 1, score: 90 },
//     ];
//     passList(students) → { yes: ["空", "海", "山"], no: [] }
//
// 復習 問1、問5、問9、05章Q04問16、05章Q07問17

export type Student = { name: string; grade: number; score: number };

export function splitByPass() {}
