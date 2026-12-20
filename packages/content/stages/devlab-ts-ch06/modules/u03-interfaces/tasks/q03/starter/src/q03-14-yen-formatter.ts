// 問14 interface PriceFormatter（format(n: number): string）と、
// それを実装する class YenFormatter を書く。"1,200円" の形
//     例: new YenFormatter().format(1200) → "1,200円"
// 型は interface で宣言し、クラスには implements PriceFormatter を付けてください。
// 引数と戻り値には型注釈を付けてください。
// ここに PriceFormatter と YenFormatter を書く
//
// 追加する関数も同じファイルから export します。
// priceTotal(prices: readonly number[], fmt: PriceFormatter, min?: number): string
// 下限の指定があればそれ以上の価格を選び、合計を1回だけ format に渡します。
// 例 priceTotal([200,600,650],new YenFormatter(),600) → "1,250円"
//
// 復習 問3、問5、問11、06章Q01問14、06章Q02問15
