// 問9 age を1増やした、新しい Named & Aged を返す
//     例: olderByOne({ name: "山田", age: 30 }) → { name: "山田", age: 31 }
// 引数と戻り値に型注釈を付ける。
// 引数の型には Named & Aged と書く。
//
// 追加する関数も同じファイルから export します。
// nextYear(person: Named & Aged): Named & Aged & { adult: boolean }
// olderByOne の結果に、来年の時点で18歳以上かを示す adult を加えます。入力は変えません。
// 例　nextYear(Object.freeze({name:"佐藤",age:17})) → {name:"佐藤",age:18,adult:true}
// olderByOne は function で宣言し、指定された引数または戻り値に & を使ってください。
//
// 復習　問1、問3、02章Q03問7、03章Q02問17

export type Named = { name: string };

export type Aged = { age: number };

export function olderByOne() {}
