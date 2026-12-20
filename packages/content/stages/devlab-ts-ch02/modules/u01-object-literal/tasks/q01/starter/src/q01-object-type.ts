// 問題
// 1. 本を表す型 Book を定義して export してください。プロパティは次の3つ
//    - title: 文字列
//    - author: 文字列
//    - price: 数値
//    （type による型の定義は03章で詳しく扱う）
//
// 2. describeBook(book) を書いてください。「『タイトル』著者（価格円）」の形の文字列を返す。
//    価格は3桁ごとにカンマで区切る
//    例: describeBook({ title: "TypeScript入門", author: "山田", price: 1200 })
//        → "『TypeScript入門』山田（1,200円）"
//
// 3. createBook(title, author, price) を書いてください。Book を返す
//    { title: title } ではなく { title } のように、プロパティ名の省略記法を使うこと
//
// 追加する関数も同じファイルから export します。
// bookOffer(title: string, author: string, price: number, quantity: number, coupon: number): string
// 題名・著者の前後の空白を除き、どちらかが空か冊数が正の整数でなければ Error。
// createBook と describeBook で単価を表示し、冊数と値引き後の合計を続けます。
// 値引きは全体に1回、最低0円です。単価とクーポンは0以上の整数です。
// 例 bookOffer(" 空 "," 星 ",1200,2,100) → "『空』星（1,200円） × 2冊 合計2,300円"
//
// 復習 問7、問9、問13、01章Q02問11、01章Q05問9、01章Q06問12

export type Book = unknown;

export function describeBook() {}

export function createBook() {}
