// 問11 Record<string, T> のすべての値に fn を当てはめた Record<string, U>（型変数を2つ使う）
//     例: mapValues({ a: 1, b: 2 }, (n) => String(n)) → { a: "1", b: "2" }
// 型変数を unknown で置き換えないでください。
// 文字列をキーにするときは __proto__ と constructor も通常の項目として扱います。
// Object.hasOwn、Object.defineProperty、Object.fromEntries が使えます。
//
// 追加する関数も同じファイルから export します。
// eachGroup<T, U>(record: Record<string, T[]>, fn: (row: T) => U): Record<string, U[]>
// eachGroup は function で宣言します。戻り値の型注釈では U を直接書かず、typeof と
// ReturnType で引数 fn の戻り値の型を取り出し、各グループの配列の要素型にしてください。
// mapValues を使い、配列を値に持つ各グループを変換します。空のグループも残し、元の配列は変更しません。
// 例　eachGroup({a:[1,3],b:[]},n=>String(n+1)) → {a:["2","4"],b:[]}
//
// 復習　問1、問9、問10、07章Q01問12、07章Q05問12、07章Q06問9

export function mapValues() {}
