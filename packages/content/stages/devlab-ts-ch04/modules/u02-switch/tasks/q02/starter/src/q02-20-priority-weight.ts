// 問20 優先度 "high"、"middle"、"low" を 3、2、1 にする
//     例: priorityWeight("middle") → 2
// 引数と戻り値に型注釈を付けます。
// switch 文で分けます。
//
// 追加する関数も同じファイルから export します。
// nextJob(jobs: readonly { title: string; priority: "high" | "middle" | "low"; dueHour: number;
//   done: boolean }[], now: number): string | null
// 現在の時と期限は同じ日の整数（0〜23）。
// 完了済みを除き、priorityWeight に期限を過ぎた場合だけ2点を加算します。最高点の題名を返します。
// 同点は期限が早いもの、それも同じなら入力順です。候補がなければ null。
// 例　nextJob([{title:"A",priority:"high",dueHour:10,done:false},{title:"B",priority:"low",dueHour:9,
//   done:false}],10) → "B"
// priorityWeight は function で宣言し、引数を switch で2つ以上の case に分けてください。
//
// 復習　問9、問17、問19、03章Q07問13、04章Q01問11

export function priorityWeight() {}
