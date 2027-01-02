// 問19 在席ステータスから通知を送るか決める
// 関数を2つ書く。どちらも function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. statusColor
//   引数: status（"online" | "busy" | "offline"）※ 在席ステータス
//   戻り値: "green" | "red" | "gray"
//     status が "online" → "green"
//     status が "busy" → "red"
//     status が "offline" → "gray"
//   条件: 引数と戻り値の型はリテラル型を | でつなぐ。string とは書かない
//   例: statusColor("online") → "green"
//
// 2. notify
//   引数: status（"online" | "busy" | "offline"）※ 在席ステータス
//   引数: message（string）※ 通知の内容
//   引数: urgent（boolean）※ 緊急なら true
//   戻り値: "送信" | "保留" | "破棄"
//     内容が空の文字列か空白だけ → "破棄"
//     内容があり、色が "green" → "送信"
//     内容があり、色が "red" で緊急 → "送信"
//     内容があり、色が "red" で緊急でない → "保留"
//     内容があり、色が "gray" → "保留"
//   条件: 色は statusColor で調べる
//   例: notify("online", " hi ", false) → "送信"
//   例: notify("online", " ", true) → "破棄"
//   （図は Web の問題ページにあります）
//
// 復習 問7、問14、問18、01章Q05問9、01章Q06問19

export function statusColor() {}
