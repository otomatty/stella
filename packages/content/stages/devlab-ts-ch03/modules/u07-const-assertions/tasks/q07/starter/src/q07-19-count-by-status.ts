// 問19 ステータスの配列から、{ todo, doing, done } それぞれの数を数える
//     例: countByStatus(["todo", "done", "done"]) → { todo: 1, doing: 0, done: 2 }
// 引数と戻り値に型注釈を付ける。
// 定義済みの Status 型を使う。
//
// 追加する関数も同じファイルから export します。
// progress(items: readonly ({ ok: true; value: Status } | { ok: false;
//   error: string })[]): { completed: number; errors: string[] }
// 成功の状態を countByStatus に渡し、成功のうち完了の割合を百分率で四捨五入します。成功がなければ0。
// 失敗のメッセージは入力順に残します。
// 例 progress([{ok:true,value:"done"},{ok:false,error:"e"},{ok:true,value:"doing"},{ok:true,
//   value:"done"}]) → {completed:67,errors:["e"]}
//
// 復習 問13、問15、問16、03章Q03問13、03章Q04問16、03章Q05問11

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

export function countByStatus() {}
