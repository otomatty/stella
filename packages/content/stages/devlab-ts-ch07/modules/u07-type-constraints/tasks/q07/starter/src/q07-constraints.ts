// 問題
// <T extends { length: number }> のように書くと、T に渡せる型を「length を持つ型」に限れます。
// そのおかげで、関数の中で T の値の length を使えるようになります。
// <K extends keyof T> と書くと、K を「T のプロパティ名のどれか」に限れます。
//
// 1. getProperty(obj, key): obj[key] を返す。key は obj のプロパティ名に限る。戻り値の型は T[K]
//    例: getProperty({ name: "山田", age: 30 }, "age") → 30（型は number）
//
// 2. longest(a, b): length が長い方を返す（同じなら a）。length を持つ型に限る
//    例: longest("abc", "de") → "abc"、longest([1, 2], [3]) → [1, 2]
//
// 3. pluck(items, key): それぞれの要素の key の値を並べた配列を返す。戻り値の型は T[K][]
//    例: pluck([{ id: 1 }, { id: 2 }], "id") → [1, 2]
//
// 4. withId(value, id): オブジェクトに id を足した新しいオブジェクトを返す。
// オブジェクトに限る（T extends object）。
//    戻り値の型は T & { id: number }
//
// テストは、制約に合わない呼び出しが型エラーになることも確かめます
// 型変数を使い、unknown で型を置き換えないでください。
// pluck の key は、配列の要素の型のプロパティ名に限ります。
// withId には id のない普通のオブジェクトを渡します。
//
// 追加する関数も同じファイルから export します。
// labelRows<T extends object, K extends keyof T>(rows: readonly T[], key: K, start: number,
//   select: (value: T[K]) => boolean): { rows: (T & { id: number })[]; values: T[K][] }
// getProperty で列の値を読み、条件を通る行だけに withId で start から連番を付けます。
// 選んだ行の列の値も pluck で入力順に取り出します。元の行に id はなく、入力は変更しません。
// 例 labelRows(Object.freeze([{n:1},{n:0},{n:3}]),"n",8,x=>x>0) → {rows:[{n:1,id:8},{n:3,id:9}],values:[1,3]}
//
// 復習 問4、問6、問11、07章Q01問13、07章Q02問13、07章Q04問14、07章Q06問9

export function getProperty() {}

export function longest() {}

export function pluck() {}

export function withId() {}
