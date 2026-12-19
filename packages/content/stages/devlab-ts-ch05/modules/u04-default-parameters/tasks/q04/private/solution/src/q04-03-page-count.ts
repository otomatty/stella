// 問3 全件数 total を perPage 件ずつに分けたときのページ数を返す。perPage を省略したら 10
//     例: pageCount(25) → 3
// 省略時の値は、引数に times = 2 のように書いてください。
// 必須の引数と戻り値には型注釈を付けてください。

export function pageCount(total: number, perPage = 10): number {
  if (!Number.isInteger(perPage) || perPage <= 0) {
    throw new Error("件数が不正です");
  }
  return Math.ceil(total / perPage);
}
