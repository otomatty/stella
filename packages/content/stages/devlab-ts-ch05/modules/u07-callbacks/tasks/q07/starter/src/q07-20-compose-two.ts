// 問20 x に f を当てはめ、その結果に g を当てはめる（g(f(x))）
//     例: composeTwo((n) => n + 1, (n) => n * 10, 2) → 30
// 引数と戻り値には型注釈を付けてください。
// composeTwo の引数は f: (n: number) => number, g: (n: number) => number, x: number です。
//
// 追加する関数も同じファイルから export します。
// transformBatches({ first, second, min = 0 }: { first: (n: number) => number;
//   second: (n: number) => number; min?: number }, ...batches: (readonly number[])[]): number[]
// 配列の順、次に要素の順で、各値に composeTwo で first、second を1回ずつ連続して適用します。
// 変換後の値が min（省略時は0）以上なら残し、1列に並べます。
// 例　transformBatches({first:n=>n+1,second:n=>n*2},[-2,-1],[2]) → [0,6]
//
// 復習　問12、問17、問19、05章Q03問19、05章Q04問7、05章Q05問18、05章Q06問12

export function composeTwo() {}
