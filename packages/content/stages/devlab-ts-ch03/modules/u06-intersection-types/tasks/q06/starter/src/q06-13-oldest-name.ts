// 問13 いちばん年上の人の名前を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Named 型と Aged 型は定義済み。
//
// oldestName
//   引数: people（readonly (Named & Aged)[]）
//   戻り値: string
//     people が空 → Error を投げる
//     それ以外 → 年齢が最も高い人の名前。同じ年齢なら先に出た人
//   条件:
//     - function で宣言する
//     - 引数の型に readonly (Named & Aged)[] と書く
//     - 元の配列は変更しない
//   例: oldestName([{ name: "山田", age: 45 }, { name: "佐藤", age: 45 }]) → "山田"
//   例: oldestName([{ name: "Z", age: 0 }]) → "Z"
//
// 復習 問1、問11、問12、02章Q07問18

export type Named = { name: string };

export type Aged = { age: number };

export function oldestName() {}
