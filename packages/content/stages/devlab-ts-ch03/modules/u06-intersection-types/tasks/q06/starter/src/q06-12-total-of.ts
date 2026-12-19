// 問12 price の合計を返す。引数は readonly (Named & Priced)[]
//     例: totalOf([りんご 150円, みかん 80円]) → 230
// 引数と戻り値に型注釈を付ける。
//
// 追加する関数も同じファイルから export します。
// selectedTotal(items: readonly (Named & Priced)[], cap: number | "無制限"): number
// 上限以下で名前が空白だけではない項目を選び、totalOf で合計します。「無制限」でも名前は検査します。
// 例　selectedTotal([{name:"茶",price:100},{name:"羊羹",price:300},{name:" ",price:5}],100) → 100
// totalOf は function で宣言し、指定された引数または戻り値に & を使ってください。
//
// 復習　問5、問6、問11、03章Q01問14、03章Q04問13

export type Named = { name: string };

export type Priced = { price: number };

export function totalOf() {}
