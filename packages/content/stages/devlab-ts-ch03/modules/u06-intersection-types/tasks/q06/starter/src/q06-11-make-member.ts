// 問11 name、age、id から Named & Aged & Identified を作る
//     例: makeMember("山田", 30, 1) → { name: "山田", age: 30, id: 1 }
// 引数と戻り値に型注釈を付ける。
// 戻り値の型には Named & Aged & Identified と書く。
//
// 追加する関数も同じファイルから export します。
// memberFrom(x: Named & Aged, id: number): (Named & Aged & Identified) | undefined
// 名前の前後の空白を除きます。空になった場合か年齢が18歳未満の場合は undefined。
// ほかは makeMember を使って登録用データを作ります。
// 例 memberFrom({name:" 雪 ",age:18},8) → {name:"雪",age:18,id:8}
// makeMember は function で宣言し、指定された引数または戻り値に & を使ってください。
//
// 復習 問2、問3、問8、02章Q01問6、03章Q03問5

export type Named = { name: string };

export type Aged = { age: number };

export type Identified = { id: number };

export function makeMember() {}
