// 問題
// q05-modules.ts から、型 CartItem と、addItem・cartTotal・cartSummary をこのファイルに移し、
// 名前付き export にする。
// q05-modules-price.ts と q05-modules-format.ts から、使うものを import する。
// 移す関数では下の数量の検査だけを追加します。
//
// このファイルに書くクラス
// ValidationError は Error を継承する。constructor(field, message) で、どの項目のエラーかを表す
// field（文字列）を readonly で持つ。name は "ValidationError" にする。
// テストがこのファイルから読み込めるように、名前付き export にする。
// addItem は、item.quantity が1以上の整数でなければ、
// new ValidationError("quantity", "数量は1以上の整数にしてください")
// を投げる（元のコードにはない確かめなので足す）。
// 同じファイルに型 Order = { id: string; at: Date; item: CartItem } を export してください。
// 価格と表示には、前の2問で作ったモジュールを使います。
//
// 追加する関数も同じファイルから export します。
// orderReport(orders: readonly Order[]): string[]
// ローカル日付ごとに同じ ID は最初の注文だけを残し、単価を税込みにしてから数量を掛けた金額を合計します。
// 日付キーは YYYY-MM-DD です。日付の古い順に「日付: 金額」を並べます。金額には formatYen を使います。
// 日時は有効、単価は0以上の整数とします。
// 重複を除いた後の数量が1以上の整数でなければ addItem と同じ ValidationError を投げます。
// linePrice と formatDays を作成済みなら利用できます。
// 旧版で合格済みの場合、priceWithTax と formatYen だけを読み込んでも解けます。
//
// 復習　問11、問19、問20、09章Q01問11、09章Q02問18、09章Q03問8、09章Q04問7

export class ValidationError {}
