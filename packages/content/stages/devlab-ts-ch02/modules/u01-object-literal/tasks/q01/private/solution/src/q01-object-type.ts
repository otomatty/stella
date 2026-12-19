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

export type Book = {
  title: string;
  author: string;
  price: number;
};

export function describeBook(book: Book): string {
  return `『${book.title}』${book.author}（${book.price.toLocaleString("ja-JP")}円）`;
}

export function createBook(title: string, author: string, price: number): Book {
  return { title, author, price };
}

export function bookOffer(
  title: string,
  author: string,
  price: number,
  quantity: number,
  coupon: number,
): string {
  const t = title.trim();
  const a = author.trim();
  if (t === "" || a === "" || !Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("入力が不正です");
  }
  const book = createBook(t, a, price);
  const total = Math.max(0, book.price * quantity - coupon);
  return `${describeBook(book)} × ${quantity}冊 合計${total.toLocaleString("ja-JP")}円`;
}
