// 問16 果物の名前を絵文字に変える
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Fruit 型と assertNever は定義済み。
//
// 1. fruitEmoji
//   引数: fruit（Fruit）
//   戻り値: "🍎" | "🍌" | "🍒"
//     "apple" → "🍎"
//     "banana" → "🍌"
//     "cherry" → "🍒"
//   条件:
//     - function で宣言し、fruit を switch で分ける
//     - default では fruit をそのまま assertNever に渡し、その結果を返す
//   例: fruitEmoji("cherry") → "🍒"
//
// 2. fruitLabels
//   引数: items（readonly unknown[]）
//   戻り値: string[]
//     整えた文字列が "apple"、"banana"、"cherry" のいずれか → fruitEmoji の結果
//     それ以外 → "?"
//   条件:
//     - 文字列だけ前後の空白を除き、小文字にする
//     - 元の位置に1件ずつ入れる。空の配列なら []
//   例: fruitLabels([" APPLE ", null, "cherry"]) → ["🍎", "?", "🍒"]
//
// 復習 問10、問14、問15、04章Q02問6、04章Q05問14、04章Q06問1

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Fruit = "apple" | "banana" | "cherry";

export function fruitEmoji() {}
