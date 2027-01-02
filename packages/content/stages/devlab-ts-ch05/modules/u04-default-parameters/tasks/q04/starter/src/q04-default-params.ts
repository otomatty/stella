// 問題
// 金額を指定のページに分けて表示する関数を4つ、function で書く。すべて export し、必須の引数と戻り値に型注釈を付ける。
//
// 1. paginate
//   引数: items（readonly string[]）
//   引数: page（number）※ 1から数えたページ番号。省略すると 1
//   引数: perPage（number）※ 1ページの件数。省略すると 10
//   戻り値: string[]
//     page か perPage が正の整数でない → Error を投げる（メッセージは自由）
//     指定ページに要素がない → []
//     それ以外 → 指定ページにある要素を入力順に並べた配列
//   条件: 省略時の値は page = 1 のように引数に書き、型注釈は付けない
//   例: paginate(["a", "b", "c", "d", "e"], 3, 2) → ["e"]
//   例: paginate(["a"], 2) → []
//
// 2. repeatText
//   引数: text（string）
//   引数: times（number）※ 繰り返す回数。省略すると 2
//   引数: separator（string）※ 区切り。省略すると ""
//   戻り値: string
//     text を times 回並べ、間に separator を入れた文字列
//   条件: 省略時の値は引数に書く
//   例: repeatText("ab") → "abab"
//   例: repeatText("ab", 3, "-") → "ab-ab-ab"
//
// 3. formatPrice
//   引数: price（number）※ 税抜価格
//   引数: currency（string）※ 通貨の単位。省略すると "円"
//   引数: withTax（boolean）※ 税を足すか。省略すると false
//   戻り値: string
//     金額を3桁ごとにカンマで区切り、currency を付けた "1,000円" の形
//   条件:
//     - withTax が true のときは10%の税を足し、1円未満を切り捨てる
//     - 省略時の値は引数に書く
//   例: formatPrice(1000) → "1,000円"
//   例: formatPrice(1000, "円", true) → "1,100円"
//
// 4. pricePage
//   引数: prices（readonly number[]）※ 税抜価格の配列
//   引数: page（number）※ 1から数えたページ番号。省略すると 1
//   引数: perPage（number）※ 1ページの件数。省略すると 10
//   引数: tax（boolean）※ 税を足すか。省略すると false
//   戻り値: string
//     指定ページの金額を "---" でつないだ文字列。対象がなければ ""
//   条件:
//     - formatPrice に価格、"円"、tax を渡して金額を表示する
//     - paginate で指定ページに絞り、エラーはそのまま呼び出し元に伝える
//     - 区切りのハイフン3個は repeatText で作る
//     - 省略時の値は引数に書く
//   例: pricePage([1000, 200]) → "1,000円---200円"
//   例: pricePage([100, 200, 300], 2, 2, true) → "330円"
//
// 復習 問3、問8、問9、05章Q01問17、05章Q02問13、05章Q03問8

export function paginate() {}

export function repeatText() {}

export function formatPrice() {}
