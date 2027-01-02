// 問1 { name, nickname? } を受け取り、nickname があれば nickname、なければ name を使って「こんにちは、◯◯さん」を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// greetUser
//   引数: user（{ name: string; nickname?: string }）
//   戻り値: string
//     nickname が文字列 → nickname を使った "こんにちは、たろうさん" の形
//     nickname が undefined → name を使った "こんにちは、山田太郎さん" の形
//   条件: 空の文字列も指定された nickname として使う
//   補足: ?? が使える
//   例: greetUser({ name: "山田太郎", nickname: "たろう" }) → "こんにちは、たろうさん"
//   例: greetUser({ name: "春", nickname: "" }) → "こんにちは、さん"
//   （図は Web の問題ページにあります）

export function greetUser() {}
