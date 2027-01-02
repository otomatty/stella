// 問14 選んだ価格を合計し、指定の形式で表示する
// インターフェースを1つ、クラスを1つ、関数を1つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. インターフェース PriceFormatter
//   メソッド: format(n: number): string
//
// 2. クラス YenFormatter implements PriceFormatter
//   条件: 引数なしで new できる
//
// メソッド format
//   引数: n（number）
//   戻り値: string
//     桁区切りのカンマを入れ、末尾に「円」を付けた文字列
//   例: new YenFormatter().format(1200) → "1,200円"
//
// 3. priceTotal
//   引数: prices（readonly number[]）
//   引数: fmt（PriceFormatter）
//   引数: min?（number）※ 下限。省略すると全価格を使う
//   戻り値: string
//     min 以上の価格を合計した値を fmt.format で文字列にした結果
//   条件:
//     - 対象が0件でも、合計の 0 を fmt.format に渡す
//     - fmt.format は1回だけ呼ぶ。同じ形のオブジェクトリテラルも使える
//   例: priceTotal([200, 600, 650], new YenFormatter(), 600) → "1,250円"
//   例: priceTotal([10, 1], { format: (n) => `${n}pt` }) → "11pt"
//
// 復習 問3、問5、問11、06章Q01問14、06章Q02問15

// ここから下に書く
