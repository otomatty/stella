// 問19 在席ステータスから色を返す。"online" は "green"、"busy" は "red"、"offline" は "gray"
// 引数: status（"online"、"busy"、"offline" のどれか。在席ステータス）
// 出力: "online" なら "green"、"busy" なら "red"、"offline" なら "gray"
// 例:
//   statusColor("online") → "green"
//   statusColor("busy") → "red"
//   statusColor("offline") → "gray"
// 条件: 引数も戻り値も、リテラル型を | でつないだ型注釈にする（引数は "online" | "busy" | "offline"、戻り値は "green" | "red" | "gray"）。string とは書かない。
export function statusColor() {}
