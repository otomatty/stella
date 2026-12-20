// 問6 オブジェクトに id を足した新しいオブジェクト。戻り値の型は T & { id: number }
//     例: addId({ name: "山田" }, 1) → { name: "山田", id: 1 }
// 型変数を使い、unknown で型を置き換えないでください。
// 引数の型は T extends object でオブジェクトに限ります。
// 受け取るのは id のない普通のオブジェクトです。
//
// 追加する関数も同じファイルから export します。
// addIds<T extends object>(rows: readonly T[], start: number): (T & { id: number })[]
// addId で先頭から順に連番を付けます。元のオブジェクトは変更しません。
// 例 addIds([Object.freeze({a:1}),{a:2}],0) → [{a:1,id:0},{a:2,id:1}]
//
// 復習 問4、問5、07章Q04問11、07章Q06問8

export function addId() {}
