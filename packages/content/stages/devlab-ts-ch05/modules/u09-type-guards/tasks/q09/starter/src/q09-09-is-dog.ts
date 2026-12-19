// 問9 【型ガード】Pet が犬か。戻り値の型は pet is { kind: "dog"; bark: string }
//     例: isDog({ kind: "dog", bark: "ワン" }) → true
// ファイル内に定義済みの Pet 型を使ってください。
//
// 復習　問7、問8、03章Q04問12

export type Pet = { kind: "dog"; bark: string } | { kind: "cat"; meow: string };

export function isDog() {}
