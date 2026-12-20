// 問13 型 Vehicle（{ type: "car"; seats } か { type: "bike" }）を定義して export し、
// capacity(vehicle: Vehicle) を書く。car は seats、bike は 1
//     例: capacity({ type: "bike" }) → 1
// 引数と戻り値に型注釈を付ける。
// type と | を使い、判別可能なユニオン型を定義する。
//
// 追加する関数も同じファイルから export します。
// seatsLeft(vehicles: readonly Vehicle[], passengers: number): number | "不足"
// capacity で定員を合計し、人数を引いて残席を返します。収まらなければ「不足」です。
// 例 seatsLeft([{type:"bike"},{type:"car",seats:4}],5) → 0
//
// 復習 問5、問7、問11、02章Q04問1、03章Q01問14
// ここに型 Vehicle と関数 capacity を書く
