// 問13 name を並べた配列を返す。Cat、Dog、Robot が混ざった配列も渡せる
//     例: namesOf([ミケ, ポチ, R2]) → ["ミケ", "ポチ", "R2"]
// 引数と戻り値には型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// alphabetical(items: readonly { name: string }[]): string[]
// name だけを持つ配列も受け付けます。namesOf で取り出し、前後の空白を取って空になった名前を除き、
// 辞書順に並べます。入力は変えません。
// 例　alphabetical([{name:" b "},{name:" "},{name:"a"}]) → ["a","b"]
//
// 復習　問2、問10、問12、02章Q04問8、02章Q05問10

export type Cat = { name: string; age: number; meow: string };

export type Dog = { name: string; age: number; breed: string };

export type Robot = { name: string; version: number };

export function namesOf() {}
