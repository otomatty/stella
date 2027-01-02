// 問9 ペットが犬かどうかを調べる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Pet 型は定義済み（kind で犬と猫を見分ける）。
//
// isDog
//   引数: pet（Pet）
//   戻り値: pet is { kind: "dog"; bark: string }
//     kind が "dog"（bark が空文字でも） → true
//     kind が "cat" → false
//   例: isDog({ kind: "dog", bark: "ワン" }) → true
//   例: isDog({ kind: "dog", bark: "" }) → true
//
// 復習 問7、問8、03章Q04問12

export type Pet = { kind: "dog"; bark: string } | { kind: "cat"; meow: string };

export function isDog() {}
