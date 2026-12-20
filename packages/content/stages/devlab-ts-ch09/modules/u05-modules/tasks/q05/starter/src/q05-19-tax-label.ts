// 問19 TAX_RATE を import し、"消費税 10%" の形の文字列を返す taxLabel() を書く（TAX_RATE × 100 を
// Math.round で整数にする）
//     例: taxLabel() → "消費税 10%"
// import 元は ./shared/q05-modules.lib です。
//
// 追加する関数も同じファイルから export します。
// dailySales(rows: readonly { at: Date; id: string; price: number }[]): Map<string, string>
// 共有ファイルの価格計算と表示も import します。不正な日付と負の価格があれば RangeError。
// ローカル日付ごとに同じ ID は最初だけを採用して、1件ずつ税込みにしてから合算し「金額（消費税 10%）
// 」と表示します。キーは YYYY-MM-DD の初出順です。
//
// 復習 問12、問14、問17、09章Q01問11、09章Q03問8、09章Q04問3

export function taxLabel() {}
