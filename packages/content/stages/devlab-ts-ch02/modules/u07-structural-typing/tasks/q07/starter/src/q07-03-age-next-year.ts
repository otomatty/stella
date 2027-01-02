// 問3 来年の年齢を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Cat 型と Dog 型は定義済み。
//
// ageNextYear
//   引数: x（{ age: number }）
//   戻り値: number
//     age に1を足した値
//   条件: age さえあれば、Cat や Dog のようにほかの項目があっても受け取る
//   例: ageNextYear({ age: 3 }) → 4
//   例: ageNextYear({ age: 0 }) → 1
//
// 復習 問1、02章Q01問2

export type Cat = { name: string; age: number; meow: string };

export type Dog = { name: string; age: number; breed: string };

export function ageNextYear() {}
