// 問7 schedule の day に event を足した、新しい Record<Weekday, string[]> を返す（元は変えない）
//     例: addEvent(schedule, "mon", "会議").mon → ["会議"]
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// planWeek(start: Record<Weekday, string[]>, changes: readonly [Weekday, string][]): Record<Weekday, string[]>
// addEvent を順に使って空欄を除いた予定を追加し、元の表は変えません。前後の空白を取り除いてから登録します。
// 例 planWeek(Object.freeze({mon:["朝"],tue:[],wed:["昼"],thu:[],fri:[]}),[["fri"," 夕 "],["fri"," "],
//   ["mon","昼"]]) → {mon:["朝","昼"],tue:[],wed:["昼"],thu:[],fri:["夕"]}
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// addEvent（Record）。関数は function で宣言します。
//
// 復習 問4、問6、07章Q03問11

export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri";

export function addEvent() {}
