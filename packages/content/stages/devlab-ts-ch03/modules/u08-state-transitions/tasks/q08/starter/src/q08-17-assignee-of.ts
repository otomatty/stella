// 問17 assigned なら担当者の名前、それ以外は undefined を返す
//     例: assigneeOf({ status: "assigned", title: "バグ", assignee: "山田" }) → "山田"
// 引数と戻り値に型注釈を付ける。
// 定義済みの Ticket 型を使い、status で状態を見分ける。
//
// 追加する関数も同じファイルから export します。
// workload(tickets: readonly Ticket[]): { waiting: number; byPerson: { [name: string]: number } }
// 未対応の件数と、assigneeOf で担当者が見つかる行の担当者別件数を返します。完了は両方から除きます。
// 担当者名は漢字とひらがなです。
// 例　workload([{status:"open",title:"a"},{status:"assigned",title:"b",assignee:"海"},
//   {status:"assigned",title:"c",assignee:"海"},{status:"closed",title:"d",resolution:"済"}]) →
//   {waiting:1,byPerson:{海:2}}
//
// 復習　問14、問15、問16、03章Q03問12、03章Q05問11

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function assigneeOf() {}
