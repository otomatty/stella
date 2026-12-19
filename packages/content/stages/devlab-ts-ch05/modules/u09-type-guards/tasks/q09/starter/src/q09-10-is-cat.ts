// 問10 【型ガード】Pet が猫か。戻り値の型は pet is { kind: "cat"; meow: string }
//     例: isCat({ kind: "cat", meow: "ニャー" }) → true
// ファイル内に定義済みの Pet 型を使ってください。
//
// 追加する関数も同じファイルから export します。
// catVoices(pets: readonly Pet[]): string[]
// isCat で絞り込み、猫だけの meow を入力順に並べます。
// 例　catVoices([{kind:"dog",bark:"a"},{kind:"cat",meow:"b"}]) → ["b"]
//
// 復習　問4、問9、05章Q01問17、05章Q07問2

export type Pet = { kind: "dog"; bark: string } | { kind: "cat"; meow: string };

export function isCat() {}
