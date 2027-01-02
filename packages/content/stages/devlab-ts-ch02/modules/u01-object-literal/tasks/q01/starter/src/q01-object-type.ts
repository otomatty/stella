// 問題
// 本の情報をまとめ、単価と値引き後の合計を表示する。
// 型を1つ、関数を3つ書く。すべて export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. 型 Book
//   title は文字列、author は文字列、price は数値
//   補足: type による型の定義は03章で詳しく扱う
//
// 2. describeBook
//   引数: book（Book）
//   戻り値: string
//     タイトル、著者、価格を "『TypeScript入門』山田（1,200円）" の形で表示
//   条件: 価格は3桁ごとにカンマで区切る
//   例:
//     book: { title: "TypeScript入門", author: "山田", price: 1200 }
//     結果: "『TypeScript入門』山田（1,200円）"
//
// 3. createBook
//   引数: title（string）
//   引数: author（string）
//   引数: price（number）
//   戻り値: Book
//     title → 引数の title
//     author → 引数の author
//     price → 引数の price
//   条件: { title } のようにプロパティ名の省略記法を使う
//   例: createBook("TypeScript入門", "山田", 1200) → { title: "TypeScript入門", author: "山田", price: 1200 }
//
// 4. bookOffer
//   引数: title（string）
//   引数: author（string）
//   引数: price（number）※ 1冊の価格。0以上の整数
//   引数: quantity（number）※ 冊数
//   引数: coupon（number）※ 値引き額。0以上の整数
//   戻り値: string
//     題名か著者が空、または冊数が正の整数でない → Error を投げる（メッセージは自由）
//     それ以外 → "『空』星（1,200円） × 2冊 合計2,300円" の形
//   条件:
//     - 題名と著者の前後の空白を除いてから扱う
//     - createBook で本を作り、describeBook で単価付きの表示を作る
//     - 単価 × 冊数から値引き額を1回引く。合計が0円を下回ったら0円にする
//     - 合計は3桁ごとにカンマで区切る
//   例: bookOffer(" 空 ", " 星 ", 1200, 2, 100) → "『空』星（1,200円） × 2冊 合計2,300円"
//   例: bookOffer("月", "星", 500, 1, 700) → "『月』星（500円） × 1冊 合計0円"
//   （図は Web の問題ページにあります）
//
// 復習 問7、問9、問13、01章Q02問11、01章Q05問9、01章Q06問12

export type Book = unknown;

export function describeBook() {}

export function createBook() {}
