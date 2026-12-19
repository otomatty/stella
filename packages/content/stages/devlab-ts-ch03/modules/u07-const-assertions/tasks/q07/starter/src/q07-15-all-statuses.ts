// 問15 STATUSES をコピーした、書き換えられる配列を返す
//     例: allStatuses() → ["todo", "doing", "done"]
// 戻り値に型注釈を付ける。
// 定義済みの STATUSES と Status を使う。
//
// 追加する関数も同じファイルから export します。
// unusedStatuses(used: readonly Status[]): Status[]
// allStatuses が返す配列から使用済みの状態を除き、元の定数の順に返します。
// 例　unusedStatuses(["doing","doing"]) → ["todo","done"]
//
// 復習　問10、問11、問14、02章Q05問13、03章Q02問17

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

export function allStatuses() {}
