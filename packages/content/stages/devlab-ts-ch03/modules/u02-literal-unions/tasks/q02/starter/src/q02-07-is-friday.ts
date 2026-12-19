// 問7 金なら true
//     例: isFriday("金") → true
// 引数と戻り値に型注釈を付ける。
// 定義済みの Weekday 型を使う。
//
// 追加する関数も同じファイルから export します。
// fridayCount(days: readonly Weekday[]): number
// isFriday を使い、何回金曜日が登場するか数えます。
// 例　fridayCount(["金","月","金"]) → 2
//
// 復習　問5、問6、02章Q04問7、03章Q01問12

export type Weekday = "月" | "火" | "水" | "木" | "金";

export function isFriday() {}
