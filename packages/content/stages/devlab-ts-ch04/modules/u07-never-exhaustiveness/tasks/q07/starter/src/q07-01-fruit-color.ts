// 問1 果物の色を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Fruit 型と assertNever は定義済み。
//
// fruitColor
//   引数: fruit（Fruit）
//   戻り値: string
//     "apple" か "cherry" → "赤"
//     "banana" → "黄"
//   条件:
//     - function で宣言し、fruit を switch で分ける
//     - default では fruit をそのまま assertNever に渡し、その結果を返す
//   例: fruitColor("banana") → "黄"

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Fruit = "apple" | "banana" | "cherry";

export function fruitColor() {}
