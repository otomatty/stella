// 問11 shared/q05-modules.lib の formatYen を、このファイルからそのまま re-export する（export { … } from …）
//
// 入力: なし（shared/q05-modules.lib の formatYen を、このファイルから再公開する問題）
// 出力: このファイルから import { formatYen } で使える関数 formatYen。
// shared/q05-modules.lib の formatYen と同じ関数（作り直さない）
// 例:
//   このファイルの formatYen は shared/q05-modules.lib の formatYen と同じものになる
// 条件:
//   - export { … } from … の形で re-export する
//   - 関数を自分で書き直さない
//
// 追加する関数も同じファイルから export します。
// totalLabel(prices: readonly number[]): string
// 再公開する関数をこのファイルから使うには別途 import します。formatYen を yen という名前で import し、
// 合計金額のラベルを返します。
// 例　totalLabel([990,50]) → "1,040円"
//
// 復習　問4、問7、問10、02章Q04問1、05章Q07問10
// ここに re-export を書く
