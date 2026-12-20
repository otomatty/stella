// 問20 id プロパティを持つものに限り、id をキーにした Record<number, T> を返す
//     例: toIdMap([{ id: 1, name: "a" }]) → { 1: { id: 1, name: "a" } }
// 型変数を使い、unknown で型を置き換えないでください。
// ID が重複したら後の行を使います。
//
// 追加する関数も同じファイルから export します。
// updateIndex<T extends { id: number }, K extends keyof T>(items: readonly T[],
//   edits: readonly { id: number; patch: Partial<Omit<T, "id">> }[],
//   field: K): { entries: Record<number, T>; values: T[K][]; missing: number[] }
// toIdMap で索引を作り、編集を順に適用します。毎回成功直後の指定列の値を values に、
// 存在しない ID は発生順に missing に記録します。id は変更せず、元のデータを変えません。
//
// 復習 問1、問4、問18、07章Q02問13、07章Q03問11、07章Q04問6、07章Q05問14

export function toIdMap() {}
