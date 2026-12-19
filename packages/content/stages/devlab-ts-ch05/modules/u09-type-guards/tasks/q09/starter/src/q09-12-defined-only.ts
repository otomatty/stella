// 問12 (number | undefined)[] から undefined を除いた number[] を返す
//     例: definedOnly([1, undefined, 2]) → [1, 2]
// 型ガード関数を使い、戻り値の型は value is number と書いてください。
//
// 追加する関数も同じファイルから export します。
// meanDefined(values: readonly (number | undefined)[], min?: number): number | undefined
// definedOnly の後に、有限で min 以上（省略なら下限なし）の値だけを平均します。対象がなければ undefined です。
// 例　meanDefined([undefined,0,-1,3,NaN],0) → 1.5
//
// 復習　問5、問6、問11、05章Q02問13、05章Q03問19、05章Q07問2

export function definedOnly() {}
