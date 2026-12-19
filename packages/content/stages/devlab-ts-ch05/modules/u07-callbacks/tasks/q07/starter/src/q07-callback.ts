// 問題
// 関数を引数として受け取る関数を書いてください。関数の型は (price: number) => number のように書く。
// 中では map や filter を使わず、for-of で回して、受け取った関数を自分で呼ぶこと。
//
// 1. applyRule(prices, rule)
//    それぞれの価格に rule を当てはめた新しい配列を返す。引数の配列は readonly number[]
//    例: applyRule([100, 200], (p) => p * 2) → [200, 400]
//
// 2. countIf(items, predicate)
//    predicate が true を返す要素の数を返す。引数の配列は readonly string[]
//
// 3. findFirst(numbers, predicate)
//    predicate が true を返す最初の要素を返す。なければ undefined
//
// 4. repeatCall(times, fn)
//    fn を times 回呼ぶ。fn には 0, 1, 2… と、何回目かを渡す。何も返さない
//
// 追加する関数も同じファイルから export します。
// checkout({ rule, minimum = 0, log }: { rule:(n:number)=>number; minimum?:number; log:string[] },
//   ...baskets: (readonly number[])[]): { total:number; count:number; first:number | undefined }
// 全てのカゴの金額を順につなぎ、applyRule で1件に1回ずつ変換します。minimum 以上の値だけを合計し、
// 該当数と最初の該当値を返します。
// repeatCall で全件を順に「変換後の金額: 採用」か「変換後の金額: 除外」の形で log に追加し、
// findFirst と countIf で最初の値と採用数を求めます。0円も区別してください。
// 例　checkout({rule:n=>n-1,log:[]},[1,3],[0]) → {total:2,count:2,first:0}
//
// 復習　問7、問9、問20、05章Q03問19、05章Q04問7、05章Q05問18、05章Q06問12

export function applyRule() {}

export function countIf() {}

export function findFirst() {}

export function repeatCall() {}
