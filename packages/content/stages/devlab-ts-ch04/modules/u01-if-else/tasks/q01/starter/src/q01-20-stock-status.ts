// 問20 在庫が 0 なら "在庫なし"、5 以下なら "残りわずか"、それ以外は "在庫あり"
//     例: stockStatus(3) → "残りわずか"
// 引数と戻り値に型注釈を付けます。
// if-else 文で分けます。短い場合は三項演算子でも構いません。
//
// 追加する関数も同じファイルから export します。
// delivery(stock: number, count: number, price: number, hour: number,
//   member: boolean): { status: string; fee: number; total: number }
// 在庫・注文数・単価は整数、在庫と単価は0以上、時は0〜23の整数です。
// 注文数が0以下または在庫超過なら Error。商品代が5000円以上か会員なら送料無料です。
// ほかは送料500円、22時〜翌5時前のみ送料を2割増しにします。注文後の stockStatus、送料、送料込み総額を返します。
// 例 delivery(6,1,4999,22,false) → {status:"残りわずか",fee:600,total:5599}
//
// 復習 問10、問15、問19、02章Q01問9、02章Q02問12、03章Q05問15

export function stockStatus() {}
