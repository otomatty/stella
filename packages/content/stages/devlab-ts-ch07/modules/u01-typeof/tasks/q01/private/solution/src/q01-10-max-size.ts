// 問10 型 MaxSize を MAX_SIZE から作る
// 定義済みの定数は書き換えません。
// 型は手で書き写さず、typeof で作ります。

export const MAX_SIZE = 100;

export type MaxSize = typeof MAX_SIZE;

export function sizeLimit(n: number): MaxSize | undefined {
  return Number.isInteger(n) && n >= 0 && n <= MAX_SIZE ? MAX_SIZE : undefined;
}
