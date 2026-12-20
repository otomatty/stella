// 問12 shared/q05-modules.lib の priceWithTax を、taxed という名前で re-export する
//
// 入力: なし（shared/q05-modules.lib の priceWithTax を、別名で再公開する問題）
// 出力: このファイルから import { taxed } で使える関数 taxed。
// shared/q05-modules.lib の priceWithTax と同じ関数（作り直さない）
// 例:
//   taxed(200) → 220
// 条件:
//   - export { 元の名前 as 新しい名前 } from … の形で、taxed という名前で re-export する
//   - 関数を自分で書き直さない
//
// 追加する関数も同じファイルから export します。
// uniquePrices(prices: readonly number[]): string[]
// 価格ごとに税込金額を計算し、同じ税込価格を最初の1件だけ残します。価格を formatYen で表示します。
// 計算と表示の関数は共有ファイルから import します。
// 例 uniquePrices([100,0,100,5]) → ["110円","0円","6円"]
//
// 復習 問7、問10、問11、02章Q04問5、09章Q02問2
// ここに re-export を書く
