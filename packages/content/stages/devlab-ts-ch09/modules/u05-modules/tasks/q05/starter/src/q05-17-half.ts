// 問17 export const half = … の形で、n の半分を返すアロー関数を export する
//
// 入力: n（数値）
// 出力: 数値。n の半分
// 例:
//   half(5) → 2.5
// 条件:
//   - export const half = … の形で、アロー関数を export する
//   - 引数と戻り値に型注釈を付ける
//
// 追加する関数も同じファイルから export します。
// sale(items: readonly Product[], selected: ReadonlySet<string>): Map<string, string>
// Product を型として、税込計算と金額表示を名前付きで読み込みます。
// 指定された名前の商品だけ half で半額にして端数を切り捨て、税込みで表示します。
// 名前は最初の商品のみを採用します。割引対象外も元の単価から税込みで表示します。負の単価は RangeError です。
//
// 復習　問11、問14、問16、09章Q01問8、09章Q02問2、09章Q04問3
// ここに half を書く
