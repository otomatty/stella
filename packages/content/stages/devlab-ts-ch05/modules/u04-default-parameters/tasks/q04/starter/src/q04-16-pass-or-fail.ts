// 問16 点数から合否を判定して記録する
// 関数を2つ、function で書く。どちらも export し、必須の引数と戻り値に型注釈を付ける。
//
// 1. passOrFail
//   引数: score（number）※ 点数
//   引数: pass（number）※ 合格点。省略すると 60
//   戻り値: "合格" | "不合格"
//     score が pass 以上 → "合格"
//     それ以外 → "不合格"
//   条件: 省略時の値は pass = 60 のように引数に書き、型注釈は付けない
//   例: passOrFail(70) → "合格"
//
// 2. recordGrades
//   引数: log（string[]）※ 判定の記録先
//   引数: scores（readonly number[]）※ 点数の配列
//   引数: pass（number）※ 合格点。省略すると 60
//   引数: label?（string）※ 見出し。省略すると "判定"
//   戻り値: number
//     合格の件数。scores が空なら何も追加せず 0
//   条件:
//     - pass の省略時の値は引数に書く。0 も合格点に使える
//     - label は ? で宣言する。空文字ならそのまま使う
//     - 各点につき passOrFail で1回判定する
//     - "判定: 合格" の形で入力順に log の末尾へ追加する
//   例:
//     const log: string[] = [];
//     recordGrades(log, [59, 60]) → 1
//     log → ["判定: 不合格", "判定: 合格"]
//
// 復習 問8、問10、問15、05章Q01問19、05章Q02問1、05章Q03問14

export function passOrFail() {}
