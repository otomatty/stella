// 問11 STATUSES の1つ前のステータスを返す。"todo" は "todo" のまま
//     例: prevStatus("done") → "doing"
// 引数と戻り値に型注釈を付ける。
// 定義済みの STATUSES と Status を使う。
//
// 追加する関数も同じファイルから export します。
// rewind(status: Status, steps: number): Status
// 指定の回数だけ prevStatus を使って前へ戻します。先頭に来たらそこに留めます。回数は0以上の整数です。
// 例　rewind("done",1) → "doing"
//
// 復習　問3、問9、問10、03章Q02問9、03章Q03問3

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

export function prevStatus() {}
