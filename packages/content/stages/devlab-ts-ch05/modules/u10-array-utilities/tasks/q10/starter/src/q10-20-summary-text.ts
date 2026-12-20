// 問20 「人数 3、平均 78.3、最高 佐藤（95）」の形にする（平均は小数第1位まで。toFixed(1)）。空なら「人数 0」
//     例: summaryText(students) → "人数 3、平均 78.3、最高 佐藤（95）"
// 引数と戻り値には型注釈を付けてください。
// ファイル内に定義済みの Student 型を使ってください。
// 元の配列や生徒のオブジェクトは変更しないでください。
//
// 追加する関数も同じファイルから export します。
// makeReport({ border=60, grade }: { border?: number; grade?: number },
//   onInvalid: (x: unknown) => void): (...rows: unknown[]) => string
// 受け取った値が文字列 name と数値 grade、score を持つかを型ガードで判定し、
// 不正な値は onInvalid に1回渡します。
// 指定学年（省略は全員）で合格点以上の生徒を呼び出すたびに順に追加し、
// これまでの合格者の summaryText を返します。0点も指定でき、各関数の集計は独立です。
//
// 復習 問2、問3、問5、問16、05章Q05問18、05章Q06問10、05章Q07問4、05章Q08問11、05章Q09問17

export type Student = { name: string; grade: number; score: number };

export function summaryText() {}
