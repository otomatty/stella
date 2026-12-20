// 問10 STATUSES の何番目（0から数える）かを返す
//     例: statusIndex("done") → 2
// 引数と戻り値に型注釈を付ける。
// 定義済みの STATUSES と Status を使う。
//
// 追加する関数も同じファイルから export します。
// byStatus(items: readonly Status[]): [number, Status][]
// statusIndex の位置と状態を組にし、位置の小さい順にします。元の配列は変更しません。
// 例 byStatus(["done","todo","doing","todo"]) → [[0,"todo"],[0,"todo"],[1,"doing"],[2,"done"]]
//
// 復習 問3、問9、02章Q06問20、03章Q02問17

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

export function statusIndex() {}
