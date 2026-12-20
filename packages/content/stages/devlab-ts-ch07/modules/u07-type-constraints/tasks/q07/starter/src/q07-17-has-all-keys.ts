// 問17 keys のプロパティがすべて undefined でなければ true。keys は readonly (keyof T)[]
//     例: hasAllKeys({ a: 1, b: undefined }, ["a"]) → true
// 型変数を使い、unknown で型を置き換えないでください。
// obj の型は T extends object でオブジェクトに限ります。
//
// 追加する関数も同じファイルから export します。
// requiredRows<T extends object, K extends keyof T>(rows: readonly T[],
//   keys: readonly K[]): { valid: T[]; errors: { index: number; keys: K[] }[] }
// hasAllKeys で確認し、全項目がある行を入力順に残します。
// 不足なら0始まりの位置と undefined だったキーを指定順で記録します。空欄・0・false は有効です。
// 例 requiredRows([{id:0,ok:false},{id:undefined,ok:undefined}],["ok","id"]) → {valid:[{id:0,
//   ok:false}],errors:[{index:1,keys:["ok","id"]}]}
//
// 復習 問14、問15、問16、07章Q02問16、07章Q03問9、07章Q04問6

export function hasAllKeys() {}
