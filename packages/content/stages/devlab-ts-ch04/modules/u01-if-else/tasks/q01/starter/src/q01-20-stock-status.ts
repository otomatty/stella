// 問20 注文後の在庫状況と送料込みの総額を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. stockStatus
//   引数: stock（number）※ 在庫数
//   戻り値: "在庫あり" | "残りわずか" | "在庫なし"
//     0 → "在庫なし"
//     0 以外で 5 以下 → "残りわずか"
//     5 より大きい → "在庫あり"
//   条件: if-else か三項演算子で場合を分ける
//   例: stockStatus(3) → "残りわずか"
//
// 2. delivery
//   引数: stock（number）※ 在庫数。0以上の整数
//   引数: count（number）※ 注文数。整数
//   引数: price（number）※ 単価（円）。0以上の整数
//   引数: hour（number）※ 時刻の「時」。0〜23の整数
//   引数: member（boolean）※ 会員なら true
//   戻り値: { status: string; fee: number; total: number }
//     count が 0 以下か在庫を超える → Error を投げる（メッセージは自由）
//     それ以外 → 次の3つを入れたオブジェクト
//     status → 注文数を引いた在庫に対する stockStatus の結果
//     fee → 送料
//     total → 商品代と送料の合計
//   条件:
//     - 商品代は注文数と単価の積
//     - 商品代が5000円以上か会員なら送料は0円
//     - それ以外の送料は500円。22時〜翌5時前だけ2割増し
//   例: delivery(6, 1, 4999, 22, false) → { status: "残りわずか", fee: 600, total: 5599 }
//
// 復習 問10、問15、問19、02章Q01問9、02章Q02問12、03章Q05問15

export function stockStatus() {}
