// 問19 点数を修正した一覧を作り、修正の件数を記録する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// 1. updateScore
//   引数: students（readonly Student[]）
//   引数: name（string）※ 修正する生徒の名前
//   引数: score（number）※ 修正後の点数
//   戻り値: Student[]
//     name と一致する生徒全員の点数を score にした新しい配列
//   条件:
//     - 生徒の並び順を保ち、該当する生徒の点数だけを変える
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//     ];
//     updateScore(students, "山田", 90) → [{ ...students[0], score: 90 }, students[1]]
//
// 2. corrected
//   引数: students（readonly Student[]）
//   引数: { name, score }（{ name: string; score: number }）※ 修正する名前と点数
//   引数: log（string[]）※ 記録を書き足す配列
//   戻り値: Student[]
//     score が0〜100の整数でない → Error を投げる（メッセージは自由）
//     対象がいない → 元の配列のコピー
//     対象がいる → updateScore で同名の全員を更新した配列
//   条件:
//     - 引数の位置で分割代入する
//     - 点数を先に確かめる。0点も有効
//     - 対象がいなければ "未登録"、いれば "空: 2件" の形で log の末尾に足す
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "空", grade: 1, score: 60 },
//       { name: "空", grade: 2, score: 60 },
//     ];
//     const log: string[] = [];
//     corrected(students, { name: "空", score: 0 }, log).map((s) => s.score) → [0, 0]
//     log → ["空: 2件"]
//
// 復習 問13、問17、問18、05章Q02問1、05章Q06問10、05章Q07問2

export type Student = { name: string; grade: number; score: number };

export function updateScore() {}
