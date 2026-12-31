// 問2 果物の値段を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Fruit 型と assertNever は定義済み。
//
// fruitPrice
//   引数: fruit（Fruit）
//   戻り値: number
//     "apple" → 150
//     "banana" → 100
//     "cherry" → 500
//   条件:
//     - function で宣言し、fruit を switch で分ける
//     - default では fruit をそのまま assertNever に渡し、その結果を返す
//   例: fruitPrice("cherry") → 500
//
// 復習 問1、04章Q02問5

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Fruit = "apple" | "banana" | "cherry";

export function fruitPrice() {}
