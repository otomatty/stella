// 問19 在席ステータスから色を返す。"online" は "green"、"busy" は "red"、"offline" は "gray"
// 引数: status（"online"、"busy"、"offline" のどれか。在席ステータス）
// 出力: "online" なら "green"、"busy" なら "red"、"offline" なら "gray"
// 例:
//   statusColor("online") → "green"
//   statusColor("busy") → "red"
//   statusColor("offline") → "gray"
// 条件: 引数も戻り値も、リテラル型を | でつないだ型注釈にする（引数は "online" | "busy" | "offline"、
// 戻り値は "green" | "red" | "gray"）。string とは書かない。
//
// 追加する関数も同じファイルから export します。
// notify(status: "online" | "busy" | "offline", message: string, urgent: boolean): "送信" | "保留" | "破棄"
// 空白だけなら破棄。statusColor の結果が緑なら送信、赤は緊急時だけ送信します。送信できない場合は保留です。
// 例　notify("online"," hi ",false) → "送信"
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習　問7、問14、問18、01章Q05問9、01章Q06問19

export function statusColor() {}
