// 問20 生徒の人数と平均点、最高点をまとめて表示する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// 1. summaryText
//   引数: students（readonly Student[]）
//   戻り値: string
//     生徒がいる → "人数 3、平均 78.3、最高 佐藤（95）" の形
//     空の配列 → "人数 0"
//   条件:
//     - 平均点は toFixed(1) で小数第1位まで表示する
//     - 最高点が同じなら元の順で先の生徒を表示する
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "空", grade: 1, score: 60 },
//       { name: "海", grade: 2, score: 90 },
//       { name: "山", grade: 1, score: 90 },
//     ];
//     summaryText(students) → "人数 3、平均 80.0、最高 海（90）"
//
// 2. makeReport
//   引数: { border, grade }（{ border?: number; grade?: number }）※ border の省略は 60、grade の省略は全学年
//   引数: onInvalid（(x: unknown) => void）※ 不正な入力をそのまま受け取る
//   戻り値: (...rows: unknown[]) => string
//     指定学年で border 点以上の生徒を順に足し、これまでの合格者の summaryText を返す関数
//   条件:
//     - 引数の位置で分割代入し、border の省略時の値もそこに書く
//     - null でないオブジェクトで、name が文字列、grade と score が数値かを型ガードで調べる
//     - 不正な値は onInvalid に1回渡す。学年や合格点で対象外の生徒は渡さない
//     - border に渡された 0 も使い、作った関数ごとに別々に集計する
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const bad: unknown[] = [];
//     const report = makeReport({ grade: 1 }, (x) => { bad.push(x); });
//     const students = [
//       { name: "空", grade: 1, score: 60 },
//       { name: "山", grade: 1, score: 90 },
//     ];
//     report() → "人数 0"
//     report(students[0], null) → "人数 1、平均 60.0、最高 空（60）"
//     report(students[1]) → "人数 2、平均 75.0、最高 山（90）"
//     bad → [null]
//
// 復習 問2、問3、問5、問16、05章Q05問18、05章Q06問10、05章Q07問4、05章Q08問11、05章Q09問17

export type Student = { name: string; grade: number; score: number };

export function summaryText() {}
